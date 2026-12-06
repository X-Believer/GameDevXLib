// The replay uses small, authored examples. Each step records the state described
// in its caption so readers can inspect the same example forward or backward.
const stage = (zh, en, values) => [zh, en, values];
const grid = (...rows) => rows.map(row => Array.from(row));
const plot = (points, lines = [], boxes = []) => ({k:'plot', v:{points,lines,boxes}});

const examples = {
  'alpha-beta': [
    stage('根要取最大值，先让左侧的最小值节点比较 5 和 6。','The maximizing root starts on the left. Its minimizing child compares 5 and 6.',
      {'棋树¦Tree':{k:'tree',v:[[0,0,'MAX'],[1,0,'MIN'],[1,1,'MIN'],[2,0,5],[2,1,6],[2,2,4],[2,3,9]]}, α:'−∞'}),
    stage('左支返回 5，根已能保证至少得到 5。','The left subtree returns 5. The root can now guarantee at least 5.',
      {'棋树¦Tree':{k:'tree',v:[[0,0,'MAX'],[1,0,5],[1,1,'MIN'],[2,0,5],[2,1,6],[2,2,4],[2,3,9]]}, α:5}),
    stage('右支首个叶子为 4，已不可能超过左支的 5，因此跳过 9。','The right minimum is already at most 4, so its leaf 9 cannot change the root decision.',
      {'棋树¦Tree':{k:'tree',v:[[0,0,5],[1,0,5],[1,1,'≤4'],[2,0,5],[2,1,6],[2,2,4],[2,3,'×']]}, α:5, β:4}),
  ],
  'behavior-tree': [
    stage('没有目标时，选择器运行巡逻分支。','With no target, the selector runs its patrol branch.', {'黑板目标¦Target':'∅','活跃节点¦Active':['Selector','Patrol','MoveTo']}),
    stage('黑板发现目标，观察者请求中止正在执行的移动。','The target key changes. Its observer aborts the running move.', {'黑板目标¦Target':'Player','活跃节点¦Active':['Selector','Patrol','Abort MoveTo']}),
    stage('旧任务交回移动控制权后，追击分支开始。','After the old move releases control, the chase branch starts.', {'黑板目标¦Target':'Player','活跃节点¦Active':['Selector','Chase','MoveTo']}),
  ],
  boids: [
    stage('选中鱼读取邻居在同一帧的位置与速度。','The highlighted fish reads its neighbors from one shared snapshot.', {'邻居位置¦Neighbors':plot([[12,25,'A'],[22,43,'B'],[42,35,'C'],[24,30,'S']])}),
    stage('过近的 B 会拉出反方向的分离向量，邻居平均速度提供对齐方向。','Nearby B contributes a separation vector. Average neighbor velocity gives the alignment direction.', {'分离与对齐¦Steering':plot([[24,30,'S'],[22,43,'B']],[[24,30,26,16],[24,30,41,30]])}),
    stage('合成后限制加速度，再把下一轮位置统一写回。','Clamp the combined acceleration before committing the new positions.', {'本帧位移¦Displacement':plot([[24,30,'S'],[31,25,'S′']],[[24,30,31,25]])}),
  ],
  bvh: [
    stage('射线先测根包围盒，命中后才访问子节点。','The ray tests the root bounds before visiting children.', {'查询¦Query':plot([],[[1,25,57,25]],[[8,8,44,36]]),'候选¦Candidates':['Root']}),
    stage('上方子包围盒与射线分离，内部图元整批跳过。','The upper box misses the ray, pruning all of its primitives.', {'查询¦Query':plot([],[[1,25,57,25]],[[10,10,17,8],[24,20,24,14]]),'候选¦Candidates':['Lower box']}),
    stage('命中近处图元后，把剩余查询截到最近距离。','A near primitive hit shortens the distance for remaining tests.', {'查询¦Query':plot([[32,25,'×']],[[1,25,32,25]],[[24,20,24,14]]),'最近距离¦Nearest t':31}),
  ],
  'dynamic-aabb': [
    stage('移动物体的紧包围盒外保留一圈余量。','A fat proxy pads the object’s tight bounds.', {'代理¦Proxy':plot([],[],[[10,10,18,18],[15,15,8,8]])}),
    stage('物体小幅移动后仍在代理内部，无需调整树。','A small move stays inside the proxy, so the tree needs no update.', {'代理¦Proxy':plot([],[],[[10,10,18,18],[19,15,8,8]])}),
    stage('物体跨出旧边界，更新代理后重新插入。','The object leaves the proxy. Reinsert it with updated bounds.', {'代理¦Proxy':plot([],[],[[29,10,18,18],[34,15,8,8]])}),
  ],
  fabrik: [
    stage('两段等长骨骼向右伸直，目标在中间关节上方。','Two equal links start horizontal. The target is above the middle joint.', {'骨骼链¦Chain':plot([[8,35,'R'],[25,35,'J'],[42,35,'T'],[25,18,'×']],[[8,35,25,35],[25,35,42,35]]),'骨长¦Link length':[1,1]}),
    stage('从末端往根回传。把末端放到目标，再调整中间关节保持长度。','The backward pass places the tip at its target and preserves the link to the middle joint.', {'骨骼链¦Chain':plot([[8,35,'R'],[25,35,'J'],[25,18,'T']],[[8,35,25,35],[25,35,25,18]]),'骨长¦Link length':[1,1]}),
    stage('根固定在原位置，再向末端校正。这组坐标刚好在一轮内收敛。','Anchor the root and sweep outward. This simple pose converges in one pass.', {'骨骼链¦Chain':plot([[8,35,'R'],[25,35,'J'],[25,18,'T']],[[8,35,25,35],[25,35,25,18]]),'末端误差¦Tip error':0}),
  ],
  'fixed-step': [
    stage('逻辑步长为 10 ms，画面帧收到 16 ms。','A frame contributes 16 ms to a simulation with 10 ms ticks.', {'累加器 ms¦Accumulator ms':16,'逻辑总步数¦Ticks':0}),
    stage('消耗一个固定步，余下 6 ms 留给下一帧。','One tick consumes 10 ms, leaving 6 ms for the next frame.', {'累加器 ms¦Accumulator ms':6,'逻辑总步数¦Ticks':1,'插值权重¦Alpha':0.6}),
    stage('下一帧增加 9 ms，累计 15 ms，再推进一个固定步。','The next frame adds 9 ms. The 15 ms total advances one more tick.', {'累加器 ms¦Accumulator ms':5,'逻辑总步数¦Ticks':2,'插值权重¦Alpha':0.5}),
  ],
  'flow-field': [
    stage('从右上角终点反向搜索，同一张场可以供所有单位查阅。','Search outward from the upper-right goal. All units share the same field.', {'距离场¦Distance field':[['·','·',0],['·','#','·'],['·','·','·']]}),
    stage('广度搜索给等权网格每一格填入到终点的距离。','Breadth-first search fills each cell with its distance to the goal.', {'距离场¦Distance field':[[2,1,0],[3,'#',1],[4,3,2]]}),
    stage('每格只存一个下降方向。有多个同代价邻居时，用固定顺序选其一。','Store a downhill direction per cell, breaking equal-cost ties in a fixed order.', {'流向¦Flow':[['→','→','G'],['↑','#','↑'],['→','→','↑']]}),
  ],
  'frustum-culling': [
    stage('用视锥的一个裁剪平面检查两组包围盒。','Test both bounds against one frustum plane.', {'平面与包围盒¦Plane and bounds':plot([],[[31,0,31,50]],[[8,12,13,13],[25,25,17,12]])}),
    stage('左盒连最靠内的点也处于平面外侧，整盒剔除。','Even the left box’s innermost point lies outside, so reject the whole box.', {'平面与包围盒¦Plane and bounds':plot([[21,18,'×']],[[31,0,31,50]],[[8,12,13,13],[25,25,17,12]]),'状态¦Status':['×','?']}),
    stage('右盒跨越平面，继续检查其余平面。','The right box crosses the plane and proceeds to the remaining tests.', {'候选¦Candidates':plot([],[[31,0,31,50]],[[25,25,17,12]])}),
  ],
  funnel: [
    stage('通道由三扇门组成，尝试直接连接起终点。','Three portals constrain the corridor. Try a direct start-to-goal segment.', {'通道¦Corridor':plot([[5,40,'S'],[55,10,'G']],[[5,40,55,10],[17,31,17,49],[30,10,30,22],[43,4,43,18]])}),
    stage('直线在第二扇门下方。收紧漏斗时要提交这一侧的拐角。','The direct segment passes below portal two. Tightening the funnel emits its limiting corner.', {'通道¦Corridor':plot([[5,40,'S'],[30,22,'C'],[55,10,'G']],[[5,40,30,22],[17,31,17,49],[30,10,30,22],[43,4,43,18]])}),
    stage('从拐角继续收紧，余下路径可以直达终点。','Restart at the corner. The remaining corridor permits a straight run to the goal.', {'路径¦Route':plot([[5,40,'S'],[30,22,'C'],[55,10,'G']],[[5,40,30,22],[30,22,55,10]])}),
  ],
  gjk: [
    stage('在 x 轴上投影两个形状。用它们的闵可夫斯基差来查询原点。','Project the two shapes onto x. Their Minkowski difference reduces overlap to an origin test.', {'A·x':[[0,1]],'B·x':[[2,3]]}),
    stage('沿 +x 拿 A 的最右点和 B 的最左点，支持值为 1−2。','Along +x, subtract B’s lowest projection from A’s highest. The support is 1−2.', {'support(+x)':-1,'A−B':[[-3,-1]]}),
    stage('整个差集在原点左侧，因此这两个形状分离。','The whole difference is left of the origin. The shapes are separated.', {'结果¦Result':'A ∩ B = ∅','沿分离轴的间隙¦Axis gap':1}),
  ],
  'grid-dda': [
    stage('射线从 (0.25, 0.25) 发出，方向为 (1, 0.5)。','Start at (0.25, 0.25) with ray direction (1, 0.5).', {'格子¦Cell':[0,0],'下次过界 tₓ, tᵧ¦Next tₓ, tᵧ':[0.75,1.5],'网格¦Grid':grid('+..','...','...')}),
    stage('先到 x 边界，进入 (1,0)，把下一个 x 时刻加 1。','The x boundary comes first. Enter (1,0) and add 1 to the next x time.', {'格子¦Cell':[1,0],'下次过界 tₓ, tᵧ¦Next tₓ, tᵧ':[1.75,1.5],'网格¦Grid':grid('o+.','...','...')}),
    stage('接着跨过 y 边界，进到 (1,1)，在这里遇到实心格。','Next cross y into the solid cell at (1,1).', {'格子¦Cell':[1,1],'命中 t¦Hit t':1.5,'网格¦Grid':grid('oo.','.+.','...')}),
  ],
  'marching-squares': [
    stage('四角按 0.5 的阈值分类，左边两个点在等值线上方。','Classify the four corners at threshold 0.5. Both left samples are above it.', {'采样¦Samples':[[1,0],[1,0]],'阈值¦Threshold':0.5}),
    stage('上下两条边各出现一次过零变化，插值得到各自中点。','The top and bottom edges cross the threshold at their midpoints.', {'交点¦Crossings':plot([[30,5,'×'],[30,45,'×']],[],[[8,5,44,40]])}),
    stage('把这对交点连起来，得到这个格内的一条等值线段。','Connect the two crossings to emit the cell’s contour segment.', {'等值线¦Contour':plot([[30,5,'×'],[30,45,'×']],[[30,5,30,45]],[[8,5,44,40]])}),
  ],
  'navmesh-build': [
    stage('先把通行面和障碍写入体素。示意图只显示同一高度层。','Rasterize floor and obstructions into spans. This sketch shows one height layer.', {'体素层¦Spans':grid('.......','...#...','...#...','.......','.......')}),
    stage('按角色半径向障碍外扩一格，标出离墙太近的位置。','Erode walkable spans by one cell to reflect agent clearance.', {'侵蚀¦Erosion':grid('...o...','..o#o..','..o#o..','...o...','.......')}),
    stage('沿可行走区域追踪轮廓，再拆成运行时的导航多边形。','Trace the surviving boundary and polygonize it for runtime use.', {'多边形示意¦Polygons':plot([],[[7,8,24,8],[24,8,24,36],[24,36,52,36],[52,36,52,45],[52,45,7,45],[7,45,7,8],[7,35,24,36]],[[26,12,10,20]])}),
  ],
  orca: [
    stage('两名角色面对面靠近，每个人都有自己的偏好速度。','Two agents approach head-on with opposing preferred velocities.', {'一维速度示意¦1D velocities':[2,-2],'相对速度¦Closing speed':4}),
    stage('假设这对角色得到的允许闭合速度上限为 2，双方各承担一半的速度修正。','Suppose their pairwise constraint caps closing speed at 2. Each agent takes half of the correction.', {'超出上限¦Excess':2,'分担修正¦Corrections':[-1,1]}),
    stage('把修正后的速度带入下一步。完整二维算法还要与其他邻居的半平面求交。','Use the corrected velocities for this step. Full 2D ORCA also intersects constraints from other neighbors.', {'一维速度示意¦1D velocities':[1,-1],'相对速度¦Closing speed':2}),
  ],
  'perlin-noise': [
    stage('一维示例在相邻格点放置梯度 +1 和 −1，采样点靠左。','In this 1D example, gradients +1 and −1 flank a sample nearer the left corner.', {'x':0.25,'梯度¦Gradients':[1,-1]}),
    stage('分别乘到格点的偏移，得到两侧贡献。','Multiply the signed offset by the gradient at each corner.', {'偏移¦Offsets':[0.25,-0.75],'贡献¦Contributions':[0.25,0.75]}),
    stage('用五次平滑权重插值，过整数格点时过渡更平顺。','Interpolate with the quintic fade to smooth the crossing between lattice cells.', {'fade(0.25)':0.103515625,'样本值¦Noise':0.3017578125}),
  ],
  'poisson-disk': [
    stage('圆盘最小间距是 1，已有 (0,0) 与 (1.4,0) 两个样本。','The minimum separation is 1. Two samples already sit at (0,0) and (1.4,0).', {'平面点¦Samples':plot([[10,32,'A'],[31,32,'B']]),'半径¦Radius':1}),
    stage('候选离 A 足够远，但距 B 约 0.67，需要拒绝。','The candidate clears A but comes within about 0.67 of B. Reject it.', {'邻域检查¦Neighbor test':plot([[10,32,'A'],[31,32,'B'],[24.25,24.5,'×']],[[24.25,24.5,31,32]]),'距 B¦Distance to B':0.67}),
    stage('换一个候选，两侧间距都达标，加入样本集合。','A second candidate clears both neighbors and joins the sample set.', {'平面点¦Samples':plot([[10,32,'A'],[31,32,'B'],[14.5,11,'C']]),'距 A、B¦Distances':[1.43,1.78]}),
  ],
  pvs: [
    stage('把室内空间拆成 A、B、C 三个区域，用门洞表示连通。','Partition an interior into three regions joined through portals.', {'区域图¦Cells':plot([[10,24,'A'],[31,24,'B'],[47,9,'C']],[[10,24,31,24],[31,24,47,9]])}),
    stage('从 A 经过第一扇门传播可见范围。转角后的第二扇门与该范围不相交。','Visibility from A passes the first door. The second door falls outside this clipped sight region.', {'传播¦Propagation':plot([[10,24,'A'],[31,24,'B'],[47,9,'×']],[[10,24,31,20],[10,24,31,29]])}),
    stage('离线结果给 A 保存候选区域 A、B，运行时再做视锥测试。','Store A and B as potential candidates. The runtime frustum can narrow them further.', {'PVS(A)':['A','B'],'运行时剔除¦Runtime test':'Frustum'}),
  ],
  'ray-slabs': [
    stage('射线进入 x 轴平板的时刻为 2，在 5 离开。','The ray enters the x slab at t=2 and leaves at t=5.', {'x 区间¦x interval':[2,5]}),
    stage('y 轴允许时刻为 1 到 3，两个条件需要同时成立。','The y slab permits t from 1 to 3. The hit must satisfy both intervals.', {'x 区间¦x interval':[2,5],'y 区间¦y interval':[1,3]}),
    stage('交集是 [2,3]，首次碰到盒子的时间是 2。','Intersect the intervals to get [2,3], with first contact at 2.', {'共同区间¦Intersection':[2,3],'命中时刻¦First hit':2}),
  ],
  reservoir: [
    stage('第一项 A 总是进入容量为一的蓄水池。','The first item A always enters a reservoir of size one.', {'已读¦Items seen':['A'],'样本¦Sample':'A','替换概率¦Replace chance':'1/1'}),
    stage('遇到 B 时以 1/2 的概率换样本。这次随机值让 B 入选。','For B, replace with probability 1/2. In this run, B is selected.', {'已读¦Items seen':['A','B'],'样本¦Sample':'B','替换概率¦Replace chance':'1/2'}),
    stage('遇到 C 时以 1/3 的概率替换，这次保留 B。每个原始项最终入选的概率仍相同。','C replaces with probability 1/3. This run keeps B, while each original item has equal final inclusion probability.', {'已读¦Items seen':['A','B','C'],'样本¦Sample':'B','替换概率¦Replace chance':'1/3'}),
  ],
  rollback: [
    stage('第 40 帧的预测输入为 +1，预测重演到第 41 帧后位置为 12。','Predict +1 at tick 40. After tick 41 the speculative position is 12.', {'帧 40, 41¦Ticks 40, 41':[+1,+1],'位置¦Position':12}),
    stage('收到第 40 帧实际输入 −1，从第 40 帧之前的位置 10 恢复。','Actual input for tick 40 is −1. Restore the pre-tick-40 position 10.', {'恢复位置¦Restored position':10,'帧 40, 41¦Ticks 40, 41':[-1,+1]}),
    stage('用确认输入重算两帧，位置先到 9，再到 10。','Replay both ticks with the corrected input. Position changes to 9 and then 10.', {'重演位置¦Replayed positions':[9,10],'当前帧¦Current tick':41}),
  ],
  sat: [
    stage('两个凸多边形在第一个候选轴的投影重叠。','The convex polygons overlap along the first candidate axis.', {'Aₓ':[1,4],'Bₓ':[3,5]}),
    stage('第二个轴的投影给出一个空隙。','Projection onto the second axis reveals a gap.', {'Aᵧ':[0,2],'Bᵧ':[3,6]}),
    stage('存在一条分离轴就够了，可以提前判定轮廓没有相交。','One separating axis is enough to reject the overlap.', {'分离距离¦Axis gap':1,'结果¦Result':'A ∩ B = ∅'}),
  ],
  slerp: [
    stage('同一轴上，从 20° 姿态开始，目标是 100°。','Start at 20° and aim for 100° around the same axis.', {'t':0,'角度¦Angle':'20°','转向¦Direction':plot([[26,34,'O']],[[26,34,44,27]])}),
    stage('球面插值取一半的角距离，得到 60°。','At the midpoint, SLERP covers half of the angular distance, giving 60°.', {'t':0.5,'角度¦Angle':'60°','转向¦Direction':plot([[26,34,'O']],[[26,34,36,17]])}),
    stage('第二个半程也是 40°，最后落在 100°。','The second half covers the same 40° and ends at 100°.', {'t':1,'角度¦Angle':'100°','转向¦Direction':plot([[26,34,'O']],[[26,34,23,14]])}),
  ],
  'snapshot-interpolation': [
    stage('缓存服务器的两份快照，位置分别为 2 和 10。','Buffer two server snapshots at positions 2 and 10.', {'服务器时间 ms¦Server time ms':[100,180],'位置¦Positions':[2,10]}),
    stage('渲染目标时间为 120 ms，位于两份快照之间的四分之一处。','The render time is 120 ms, one quarter of the way between snapshots.', {'渲染时间 ms¦Render time ms':120,'插值权重¦Alpha':0.25}),
    stage('在两位置间插值，得到本次渲染坐标 4。','Blend the positions to render at 4.', {'位置 [A, 显示, B]¦Positions [A, view, B]':[2,4,10]}),
  ],
  'spatial-grid': [
    stage('格宽为 1，中心为 −0.2 的对象需要用 floor 算格号。','With unit cells, a center at −0.2 uses floor for its cell index.', {'中心 x¦Center x':-0.2,'格号¦Cell index':-1}),
    stage('若包围盒跨过零点，就同时登记到 −1 格与 0 格。','A bound straddling zero is inserted in both cells −1 and 0.', {'盒范围¦Bounds':[-0.6,0.2],'登记桶¦Inserted buckets':[-1,0]}),
    stage('查询命中两个桶时先去重，再把对象交给精确测试。','Deduplicate a proxy returned by both buckets before running an exact test.', {'桶返回¦Candidates':['A','A'],'精确测试¦Exact test':['A']}),
  ],
  'sweep-prune': [
    stage('把三个盒投影到 x 轴，按照端点从左到右扫描。','Project three boxes to x and scan their sorted endpoints.', {'A':[1,4],'B':[2,5],'C':[6,8]}),
    stage('B 开始时 A 仍活跃，这一对需要检查剩余坐标轴。','A is active at B’s start. The pair must be checked along the other axes.', {'扫描坐标¦Sweep x':2,'活跃¦Active':['A','B'],'候选对¦Candidate':['A–B']}),
    stage('C 开始前 A、B 都已结束，无需与 C 配对。','A and B have both ended before C begins, so neither pairs with C.', {'扫描坐标¦Sweep x':6,'活跃¦Active':['C'],'候选对¦Candidate':['A–B']}),
  ],
  'swept-aabb': [
    stage('小盒中心从 x=0 移到 x=10，墙在 [5,6]，两个端点都在墙外。','The box center travels from x=0 to x=10, with wall [5,6] between the endpoints.', {'中心线段¦Center segment':[0,10],'墙¦Wall':[5,6],'半尺寸¦Half extent':0.5}),
    stage('用小盒半尺寸把墙沿 x 扩张，转成移动点与扩张盒的求交。','Expand the wall by the moving half extent and intersect the center segment.', {'扩张范围¦Expanded wall':[4.5,6.5],'中心线段¦Center segment':[0,10]}),
    stage('中心最早在 x=4.5 命中，发生在本步的 45%。','First contact is at center x=4.5, or 45% of the way through the step.', {'命中 x¦Hit x':4.5,'命中分数¦Hit fraction':0.45}),
  ],
  wfc: [
    stage('三格通道起初都允许横向路块或实墙，邻接边必须一致。','Each of three cells starts with either a straight road or a solid wall. Neighboring edges must match.', {'候选域¦Domains':[['━','■'],['━','■'],['━','■']]}),
    stage('固定中央格为横向路块，两端都要求连接到路。','Resolve the center to a horizontal road. Its two neighbors must expose road edges.', {'候选域¦Domains':[['━','■'],['━'],['━','■']]}),
    stage('传播移除两个不能接上的实墙候选，三格形成一条连续路。','Propagation removes the two incompatible walls. A continuous road remains.', {'候选域¦Domains':[['━'],['━'],['━']]}),
  ],
};

export const gameAlgorithmTraces = Object.fromEntries(Object.entries(examples).map(([id, stages]) => [
  'game-algorithm-' + id,
  {total:stages.length, frames:stages.map(([zh,en,values],index) => [index+1,0,values,[zh,en]])},
]));
