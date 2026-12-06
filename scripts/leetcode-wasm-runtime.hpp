#include <algorithm>
#include <array>
#include <bitset>
#include <cctype>
#include <climits>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <deque>
#include <functional>
#include <limits>
#include <list>
#include <map>
#include <numeric>
#include <optional>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <string_view>
#include <tuple>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

namespace gdx {
using std::size_t;

extern "C" __attribute__((import_module("trace"), import_name("emit")))
void emit(unsigned event, int line, const char* json, unsigned size);

constexpr unsigned inputSize = 8192;
constexpr unsigned eventLimit = 600;
alignas(4) inline unsigned char input[inputSize]{};
inline unsigned events, stride;

extern "C" __attribute__((export_name("input_buffer")))
unsigned char* inputBuffer() { return input; }

template<class T> struct Vector : std::false_type {};
template<class T, class A> struct Vector<std::vector<T,A>> : std::true_type { using Element = T; };
template<class T> struct Pair : std::false_type {};
template<class A, class B> struct Pair<std::pair<A,B>> : std::true_type {};
template<class T> struct Fixed : std::integral_constant<size_t,0> {};
template<class T, size_t N> struct Fixed<std::array<T,N>> : std::integral_constant<size_t,N> {};
template<class T, size_t N> struct Fixed<T[N]> : std::integral_constant<size_t,N> {};
template<class T, class = void> struct Iterable : std::false_type {};
template<class T> struct Iterable<T, std::void_t<decltype(std::declval<const T&>().begin()),
                                               decltype(std::declval<const T&>().end())>> : std::true_type {};

struct Reader {
    unsigned position = 0;
    unsigned end;

    int integer() {
        if (position + sizeof(int) > end) std::abort();
        int value;
        std::memcpy(&value, input + position, sizeof(value));
        position += sizeof(value);
        return value;
    }

    template<class T> T next() {
        if constexpr (Vector<T>::value) {
            const int count = integer();
            if (count < 0 || count > 256) std::abort();
            T values;
            values.reserve(count);
            for (int i = 0; i < count; ++i) values.push_back(next<typename Vector<T>::Element>());
            return values;
        } else if constexpr (std::is_same_v<T,std::string>) {
            const int count = integer();
            if (count < 0 || static_cast<unsigned>(count) > end - position) std::abort();
            std::string value(reinterpret_cast<char*>(input + position),count);
            position += count;
            return value;
        } else {
            return static_cast<T>(integer());
        }
    }
};

inline void quote(std::string& json, std::string_view value, size_t cap) {
    json.push_back('"');
    for (unsigned char ch : value.substr(0,cap)) {
        if (ch == '"' || ch == '\\') {
            json.push_back('\\');
            json.push_back(ch);
        } else if (ch < 32) {
            constexpr char digits[] = "0123456789abcdef";
            json += "\\u00";
            json.push_back(digits[ch >> 4]);
            json.push_back(digits[ch & 15]);
        } else json.push_back(ch);
    }
    if (value.size() > cap) json += "…";
    json.push_back('"');
}

template<class T>
void jsonValue(std::string& json, const T& value, bool result, int depth = 0) {
    if (depth > 4) { json += "null"; return; }
    if constexpr (std::is_same_v<T,bool>) json += value ? "true" : "false";
    else if constexpr (std::is_same_v<T,char>) quote(json,std::string_view(&value,1),1);
    else if constexpr (std::is_integral_v<T>) json += std::to_string(value);
    else if constexpr (std::is_floating_point_v<T>) {
        if (std::isfinite(value)) json += std::to_string(value);
        else json += "null";
    } else if constexpr (std::is_convertible_v<T,std::string_view>) quote(json,value,result ? 4096 : 96);
    else if constexpr (Pair<T>::value) {
        json.push_back('[');
        jsonValue(json,value.first,result,depth+1);
        json.push_back(',');
        jsonValue(json,value.second,result,depth+1);
        json.push_back(']');
    } else if constexpr (Fixed<T>::value > 64) {
        // A lookup table is easier to follow by index. Zero entries are implicit.
        json += "{\"k\":\"slots\",\"v\":[";
        int count = 0;
        for (size_t i = 0; i < Fixed<T>::value; ++i) {
            if (value[i] == 0) continue;
            if (count) json.push_back(',');
            if (count++ == 96) { quote(json,"…",3); break; }
            json += '[' + std::to_string(i) + ',';
            jsonValue(json,value[i],result,depth+1);
            json.push_back(']');
        }
        json += "]}";
    } else if constexpr (Iterable<T>::value || Fixed<T>::value > 0) {
        json.push_back('[');
        int count = 0;
        for (const auto& item : value) {
            if (count) json.push_back(',');
            if (count == (result ? 512 : 96)) {
                quote(json,"…",3);
                break;
            }
            if constexpr (std::is_same_v<T,std::vector<bool>>) jsonValue(json,static_cast<bool>(item),result,depth+1);
            else jsonValue(json,item,result,depth+1);
            ++count;
        }
        json.push_back(']');
    } else json += "null";
}

template<class T> struct Field { const char* key; const T& value; };
template<class T> Field<T> field(const char* name, const T& value) { return {name,value}; }

template<class T>
void put(std::string& json, Field<T> field, bool result) {
    if constexpr (std::is_arithmetic_v<T> || Iterable<T>::value || Pair<T>::value || Fixed<T>::value > 0 ||
                  std::is_convertible_v<T,std::string_view>) {
        if (json.size() > 1) json.push_back(',');
        quote(json,field.key,64);
        json.push_back(':');
        jsonValue(json,field.value,result);
    }
}

template<class... T> void snapshot(int line, bool result, T... fields) {
    if (!result && events++ / stride >= eventLimit) return;
    if (!result && (events - 1) % stride != 0) return;
    std::string json = "{";
    (put(json,fields,result), ...);
    json.push_back('}');
    emit(events + (result ? 1 : 0),line,json.data(),json.size());
}

template<class... T> void step(int line,T... fields) { snapshot(line,false,fields...); }
template<class... T> void finish(T... fields) { snapshot(0,true,fields...); }
}
