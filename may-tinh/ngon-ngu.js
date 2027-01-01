/* Chữ của máy MH-10 bằng tiếng Anh, Pháp, Nhật, Trung, Hàn. Chỉ tải khi em chọn ngôn ngữ khác tiếng Việt.
   CHU: mỗi dòng là tiếng Việt | Anh | Pháp | Nhật | Trung | Hàn. Cột tiếng Việt phải trùng từng chữ với màn hình trong may.js.
   HD: 43 mục hướng dẫn, đúng thứ tự trong HDAN. Ghi tên mục, rồi từng dòng, ngăn nhau bằng dấu ¶. {CALC} là một phím, _x_ là chữ nghiêng, ^[2] là số mũ.
   Mỗi dòng màn hình chỉ chừng 16 chữ cái hoặc 8 chữ Hán, dài quá máy tự bóp hẹp lại. */
window.MAY_NN = (()=>{
const CHU = `
Ptính thường|Calculate|Calculs|基本計算|普通计算|기본 계산
Số phức|Complex|Complexes|複素数|复数|복소수
Hệ đếm cơ số N|Base-N|Base-N|n進計算|N进制|N진법
Ma trận|Matrix|Matrices|行列|矩阵|행렬
Vectơ|Vector|Vecteurs|ベクトル|向量|벡터
Thống kê|Statistics|Statistiques|統計|统计|통계
Số học|Number theory|Arithmétique|整数|数论|정수론
Bảng giá trị|Table|Tableau|数表|函数表格|함수표
Ptrình/HệPtrình|Equation/System|Équat./Système|方程式|方程/方程组|방정식
Bất Ptrình|Inequality|Inéquation|不等式|不等式|부등식
Đúng/Sai|Verify|Vrai/Faux|正誤判定|验证|참/거짓
Tỉ lệ thức|Ratio|Proportion|比例|比例|비례식
Hình học|Geometry|Géométrie|図形|几何|기하
Lỗi phép tính|Math ERROR|Erreur math|数学エラー|数学错误|수학 오류
Lỗi cú pháp|Syntax ERROR|Erreur syntaxe|構文エラー|语法错误|구문 오류
Lỗi kích thước|Dimension ERROR|Err. dimension|次元エラー|维数错误|차원 오류
Lỗi đối số|Argument ERROR|Err. argument|引数エラー|参数错误|인수 오류
Không giải được|Can't Solve|Non résolu|解けません|无法求解|풀 수 없음
Ngắt AC|Time Out|Interrompu|中断|计算中断|계산 중단
Lỗi ngăn xếp|Stack ERROR|Erreur pile|スタックエラー|堆栈错误|스택 오류
Lỗi|ERROR|Erreur|エラー|错误|오류
Hủy|Cancel|Annuler|中止|取消|취소
Đi đến|Goto|Aller à|移動|转到|이동
Chọn|Select|Choisir|選択|选择|선택
Xác nhận|Execute|Valider|実行|确认|실행
Có|Yes|Oui|はい|是|예
Tạo vectơ|Define Vector|Créer vecteur|ベクトル作成|定义向量|벡터 정의
Sửa vectơ|Edit Vector|Modif. vecteur|ベクトル編集|编辑向量|벡터 편집
Tạo ma trận|Define Matrix|Créer matrice|行列を作成|定义矩阵|행렬 정의
Sửa ma trận|Edit Matrix|Modif. matrice|行列を編集|编辑矩阵|행렬 편집
Tạo tập hợp|Define Set|Créer ensemble|集合を作成|定义集合|집합 정의
Sửa tập hợp|Edit Set|Modif. ensemble|集合を編集|编辑集合|집합 편집
Chỉnh sửa|Edit|Modifier|編集|编辑|편집
Kích thước?|Dimension?|Dimension ?|次元?|维数?|차원?
Số dòng?|Rows?|Lignes ?|行数?|行数?|행의 수?
Số cột?|Columns?|Colonnes ?|列数?|列数?|열의 수?
Tích vô hướng|Dot Product|Prod. scalaire|内積|数量积|내적
Góc giữa 2vectơ|Angle|Angle|なす角|向量夹角|사잇각
Vectơ đơn vị|Unit Vector|Vect. unitaire|単位ベクトル|单位向量|단위벡터
Định thức|Determinant|Déterminant|行列式|行列式|행렬식
Mtrận chuyển vị|Transposition|Transposée|転置行列|转置矩阵|전치행렬
Ma trận đơn vị|Identity|Mat. identité|単位行列|单位矩阵|단위행렬
Hàm Hypebolic|Hyperbolic Func|Fct hyperbol.|双曲線関数|双曲函数|쌍곡선함수
Đơn vị góc|Angle Unit|Unité d'angle|角度単位|角度单位|각도 단위
Ký hiệu kthuật|Engineer Symbol|Symb. ingénieur|工学記号|工程符号|공학 기호
Acgumen|Argument|Argument|偏角|辐角|편각
Số phức liên hợp|Conjugate|Conjugué|共役複素数|共轭复数|켤레복소수
Phần thực|Real Part|Partie réelle|実部|实部|실수부
Phần ảo|Imaginary Part|Partie imagin.|虚部|虚部|허수부
Giải Ptrình|Solve Equation|Résoudre|方程式を解く|解方程|방정식 풀기
Nhập/Xuất|Input/Output|Saisie/Résult.|入力/出力|输入/输出|입력/출력
Định dạng số|Number Format|Format nombre|表示桁数|数字格式|숫자 형식
Kết quả phân số|Fraction Result|Result. fract.|分数表示|分数结果|분수 결과
Số tphân thoàn|Recurring Dec|Déc. périod.|循環小数|循环小数|순환소수
Dấu thập phân|Decimal Mark|Signe décimal|小数点|小数点符号|소수점 기호
Dấu cách 3 chsố|Digit Separator|Sépar. milliers|桁区切り|数位分隔|자릿수 구분
Sáng/tối Mhình|Contrast|Contraste|コントラスト|对比度|화면 명암
Đóng ngoặc|Auto Close )|Fermer ) auto|括弧の補完|自动右括号|괄호 자동
Ngôn ngữ|Language|Langue|言語|语言|언어
Stn vào/Stp ra|MathI/DecimalO|MathI/DécimalO|数式/小数|数学/小数|수식/소수
Stn vào/ra|MathI/MathO|MathI/MathO|数式/数式|数学/数学|수식/수식
Dòng vào/Stp ra|LineI/DecimalO|LigneI/DécimO|ライン/小数|线性/小数|줄/소수
Dòng vào/ra|LineI/LineO|LigneI/LigneO|ライン/ライン|线性/线性|줄/줄
Rađian|Radian|Radian|ラジアン|弧度|라디안
Độ|Degree|Degré|度|角度|도
Grad|Gradian|Grade|グラード|百分度|그라드
Chọn số tphân|Fix|Nb décimales|小数点以下|小数位数|소수 자리
Dạng a×10ⁿ|Sci|Scientifique|指数表示|科学计数|과학 표기
Viết sbt|Norm|Normal|標準表示|一般格式|일반 표기
Chọn stp:chọn 0~9|Fix:Select 0~9|Fix:choisir 0~9|小数:選択0~9|小数:选择0~9|소수:선택0~9
a×10ⁿ:chọn 0~9|Sci:Select 0~9|Sci:choisir 0~9|指数:選択0~9|科学:选择0~9|과학:선택0~9
Viết sbt:chọn 1~2|Norm:Select 1~2|Norm:choisir 1~2|標準:選択1~2|一般:选择1~2|일반:선택1~2
BẬT ký hiệu kth?|Use Eng Symbol?|Symb. ingén. ?|工学記号を使う?|使用工程符号?|공학 기호 사용?
BẬT tần số?|Frequency?|Effectifs ?|度数を使う?|使用频数?|도수 사용?
BẬT kquả số phức?|Complex Roots?|Rac. complexes ?|複素数解?|复数根?|복소수 근?
BẬT số tp thoàn?|Recurring Dec?|Déc. périod. ?|循環小数?|循环小数?|순환소수?
BẬT dcách 3 chsố?|Separator?|Séparateur ?|桁区切り?|数位分隔?|자릿수 구분?
Mở|On|Activé|オン|开|켜기
Tắt|Off|Désactivé|オフ|关|끄기
Sử dụng|Use|Utiliser|使う|使用|사용
Không sử dụng|Do not use|Ne pas utiliser|使わない|不使用|사용 안 함
Chấm|Dot|Point|ドット|点|점
Phẩy|Comma|Virgule|カンマ|逗号|쉼표
Sáng|Light|Clair|淡い|浅|밝게
Tối|Dark|Foncé|濃い|深|어둡게
Hằng số chung|Universal|Universelles|普遍定数|普适常数|보편 상수
Hằng số điện từ|Electromagnetic|Électromagn.|電磁気定数|电磁常数|전자기 상수
Hsố ntử & hnhân|Atomic&Nuclear|Atom. & nucl.|原子・原子核|原子与核|원자와 핵
Hsố vlý-hhọc|Physico-Chem|Physico-chim.|物理化学|物理化学|물리화학
Gtrị thông qua|Adopted Values|Val. adoptées|協定値|协定值|채택값
Khác|Other|Autres|その他|其他|기타
Độ dài|Length|Longueur|長さ|长度|길이
Diện tích|Area|Aire|面積|面积|넓이
Thể tích|Volume|Volume|体積|体积|부피
Khối lượng|Mass|Masse|質量|质量|질량
Vận tốc|Velocity|Vitesse|速度|速度|속도
Áp suất|Pressure|Pression|圧力|压强|압력
Năng lượng|Energy|Énergie|エネルギー|能量|에너지
Công suất|Power|Puissance|仕事率|功率|일률
Nhiệt độ|Temperature|Température|温度|温度|온도
Cài đặt lại?|Reset?|Réinitialiser ?|リセット?|重置?|초기화?
Đgý cài đặt lại?|Reset OK?|Confirmer ?|リセット実行?|确认重置?|초기화할까요?
Thiết lập dliệu|Setup Data|Réglages|設定データ|设置数据|설정값
Bộ nhớ|Memory|Mémoire|メモリー|存储器|메모리
Khởi tạo tất cả|Initialize All|Tout réinit.|すべて初期化|全部初始化|모두 초기화
Hệ phương trình|Simul Equation|Système d'équat.|連立方程式|方程组|연립방정식
Số lượng ẩn số?|Unknowns?|Inconnues ?|未知数の数?|未知数个数?|미지수 개수?
Phương trình|Polynomial|Polynôme|高次方程式|多项式方程|다항방정식
đa thức bậc?|Degree?|Degré ?|次数?|次数?|차수?
Vô nghiệm|No Solution|Sans solution|解なし|无解|해가 없음
Vô số nghiệm|Infinite Sol|Infinité de sol.|解は無数|无穷多解|해가 무수함
Tất cả số thực|All Real Numbers|Tous les réels|すべての実数|全体实数|모든 실수
GTNN|Min|Min|最小値|最小值|최솟값
GTLN|Max|Max|最大値|最大值|최댓값
Cực tiểu của|Local Min of|Min. local de|極小値|极小值|극솟값
Cực đại của|Local Max of|Max. local de|極大値|极大值|극댓값
Không có CĐ/CT|No Local Max/Min|Pas d'extremum|極値なし|无极值|극값 없음
Phạm vi bảng|Table Range|Plage tableau|表の範囲|表格范围|표의 범위
Bđầu|Start|Début|開始|起始|시작
Kthúc|End   |Fin   |終了 |终止 |끝   
Bước|Step |Pas  |間隔|步长|간격
Đúng|True|Vrai|正しい|正确|참
Sai|False|Faux|誤り|错误|거짓
Tính tkê 1-biến|1-Variable|1 variable|1変数統計|单变量统计|1변수 통계
Tính tkê 2-biến|2-Variable|2 variables|2変数統計|双变量统计|2변수 통계
Dữ liệu ghép nhóm|Grouped Data|Données groupées|階級データ|分组数据|계급 자료
Bảng Dliệu A|Data Table A|Table A|データ表A|数据表A|자료표 A
Bảng Dliệu B|Data Table B|Table B|データ表B|数据表B|자료표 B
Gtrị bđầu|Start    |Début    |開始値|起始值|시작값
Độ rộng|Width  |Ampl.  |階級幅|组距|너비
Số nhóm|Groups |Classes|階級数|组数|계급수
Chọn kiểu tính|Select Type|Choisir type|種類を選択|选择类型|유형 선택
Tính 1-biến|1-Variable Calc|Calc. 1 var.|1変数計算|单变量计算|1변수 계산
Tính 2-biến|2-Variable Calc|Calc. 2 var.|2変数計算|双变量计算|2변수 계산
Tính ghép nhóm|Grouped Calc|Calc. groupé|階級の計算|分组计算|계급 계산
Tính hồi quy|Regression Calc|Calc. régress.|回帰計算|回归计算|회귀 계산
Dữ liệu|Data|Données|データ|数据|자료
Phép tính tổng|Summation|Somme|総和|求和|합계
Biến thống kê|Variable|Variable|統計変数|统计变量|통계 변수
Nhỏnhất/Lớnnhất|Min/Max|Min/Max|最小/最大|最小/最大|최소/최대
Phân phối chuẩn|Normal Dist|Loi normale|正規分布|正态分布|정규분포
Hồi quy|Regression|Régression|回帰|回归|회귀
Freq|Freq|Eff.|度数|频数|도수
From|From|De|以上|从|이상
To|To|À|未満|至|미만
Med|Med|Méd|中央値|中位数|중앙값
Mode|Mode|Mode|最頻値|众数|최빈값
Tập hợp|Set|Ensemble|集合|集合|집합
Tập|Set|Ens.|集合|集合|집합
Thừa số ngtố|Prime Factor|Fact. premiers|素因数分解|质因数分解|소인수분해
thừa số ngtố|Prime Factor|Fact. premiers|素因数分解|质因数分解|소인수분해
UCLN|GCD|PGCD|最大公約数|最大公约数|최대공약수
BCNN|LCM|PPCM|最小公倍数|最小公倍数|최소공배수
ước chung lnhất|GCD|PGCD|最大公約数|最大公约数|최대공약수
bội chung nnhất|LCM|PPCM|最小公倍数|最小公倍数|최소공배수
Chia có dư|Remainder|Div. euclid.|余りのある割算|带余除法|나머지 나눗셈
Dư|R|R|余り|余数|나머지
Tương giao|Intersect|Intersection|位置関係|位置关系|위치 관계
Phần hợp|Union|Union|和集合|并集|합집합
Phần giao|Intersection|Intersect.|共通部分|交集|교집합
Phần hiệu|Difference|Différence|差集合|差集|차집합
Phần Hợp|Union|Union|和集合|并集|합집합
Phần Giao|Intersection|Intersection|共通部分|交集|교집합
Phần Hiệu|Difference|Différence|差集合|差集|차집합
Rỗng|Empty|Vide|空集合|空集|공집합
Giữa|Of   |Entre|対象|对象|대상
Và|And|Et |と|和|와
Từ|From|De|始|从|부터
Đến|To |À  |終|到|까지
Qua|By |Par|通|过|지남
Điểm|Point|Point|点|点|점
Tạo Điểm|Define Point|Créer point|点を作成|定义点|점 정의
Sửa Điểm|Edit Point|Modif. point|点を編集|编辑点|점 편집
Đường thẳng|Line|Droite|直線|直线|직선
Nhập Đthẳng|Define Line|Créer droite|直線を入力|输入直线|직선 입력
Sửa Đthẳng|Edit Line|Modif. droite|直線を編集|编辑直线|직선 편집
Mặt phẳng|Plane|Plan|平面|平面|평면
Nhập mặt phẳng|Define Plane|Créer plan|平面を入力|输入平面|평면 입력
Sửa mặt phẳng|Edit Plane|Modif. plan|平面を編集|编辑平面|평면 편집
Đường tròn|Circle|Cercle|円|圆|원
Nhập Đường tròn|Define Circle|Créer cercle|円を入力|输入圆|원 입력
Sửa Đường tròn|Edit Circle|Modif. cercle|円を編集|编辑圆|원 편집
Mặt cầu|Sphere|Sphère|球面|球面|구면
Nhập Mặt cầu|Define Sphere|Créer sphère|球面を入力|输入球面|구면 입력
Sửa Mặt cầu|Edit Sphere|Modif. sphère|球面を編集|编辑球面|구면 편집
Loại hình học|Geometry Type|Type de figure|図形の種類|几何类型|도형 종류
Khoảng cách|Distance|Distance|距離|距离|거리
Pt đường thẳng|Line Equation|Éq. de droite|直線の方程式|直线方程|직선의 방정식
Song song|Parallel|Parallèles|平行|平行|평행
Trùng|Coincident|Confondus|一致|重合|일치
V.góc|Perpendicular|Perpendic.|垂直|垂直|수직
Chéo|Skew|Non coplan.|ねじれ|异面|꼬인 위치
Thuộc|Contained|Inclus|含まれる|在面内|포함
Cắt|Intersecting|Sécants|交わる|相交|만남
K.Cắt|No Intersection|Disjoints|交わらない|不相交|만나지 않음
1 điểm|1 Point|1 point|1点で交わる|交于1点|한 점
2 điểm|2 Points|2 points|2点で交わる|交于2点|두 점
LƯU|STO|STO|STO|STO|STO
TP|FIX|FIX|FIX|FIX|FIX
CHÈN|INS|INS|INS|INS|INS
Hướng dẫn|Guide|Guide|ガイド|指南|가이드
Toán không bao giờ|Math will never|Les maths ne te|数学はきみを|数学永远|수학은 너를
chê em đâu nha|turn you away|rejetteront jamais|見捨てないよ|不会嫌弃你哦|절대 외면하지 않아`;
const HD = {
en:['Basics;Equations;Functions;Sequences;Geometry',`
Mr. Hoàng's guide¶{▼} {▲} next or previous. {◀} {▶} change topic.¶Press any key, like {CALC} or {SHIFT} {CALC}, to see what it does.¶{AC} to exit.
MENU, SETUP, OPTN¶{MENU} picks a mode: 5 vectors, 6 statistics, 8 table, 9 equations.¶{SHIFT} {MENU} opens the settings.¶{OPTN} shows extra tools for the mode.
Change language¶{SHIFT} {MENU} {▲} {3}, then pick a language.¶Vietnamese is always number {1}.
Fractions, roots, powers¶{▼} to the denominator, {▶} to leave the box.¶{SHIFT} {√} cube root, {SHIFT} {_x_^[■]} nth root.¶Use {◀} {▶} to go back and fix.
Fraction or decimal¶After the result, press {S⇔D}.¶Mixed number: {SHIFT} {S⇔D}.¶7/3 becomes 2.(3), 2.333333333 and 2⌟1⌟3.
Negatives, ×10, π, e¶{(−)} is the negative sign, {−} is subtraction.¶{×10^[x]} is fast: 2 {×10^[x]} 6 is 2 million.¶{SHIFT} {×10^[x]} gives π, {ALPHA} {×10^[x]} gives e.
Absolute value¶{SHIFT} {(} then type the expression inside.¶Example: |−3| = 3.
sin, cos, tan, angles¶Find an angle: {SHIFT} {sin}. sin⁻¹(0.5) = 30.¶For cot _x_, type 1 ÷ tan _x_.¶Check D (degrees) or R (radians) on the screen first.
Degrees or radians¶{SHIFT} {MENU} {2}, then {1} degrees or {2} radians.¶Angles with π need radians. 30° or 45° need degrees.
Degrees, minutes¶30 {° ’ ”} 15 {° ’ ”} means 30°15’.¶After the result, {° ’ ”} switches: 30°15’ = 30.25.
Logarithms¶{log■□}: base, {▶}, number. log₂8 = 3.¶{SHIFT} {(−)} is log base 10.¶{ln} is base e. {SHIFT} {ln} gives e^[x].
Save to A, B, C¶After the result, press {STO} and a letter key. {STO} {(−)} saves to A.¶Recall: {ALPHA} {(−)}.¶See all: {SHIFT} {STO}.
Running total with M+¶{M+} adds the result to M.¶{SHIFT} {M+} subtracts it from M.¶Recall: {ALPHA} {M+}.
Percent, compound interest¶The % sign is {SHIFT} {Ans}.¶2 million at 6% a year for 5 years: 2000000×(1+6%)^[5] = 2676451.155.
Rounding decimals¶{SHIFT} {MENU} {3} {1}, then the number of digits, like {2}.¶Still a fraction? Press {S⇔D} until you see 0.33.¶Undo: {SHIFT} {MENU} {3} {3} {1}.
Delete, undo, power off¶{DEL} deletes, {ALPHA} {DEL} undoes. {AC} clears the line.¶Reset everything: {SHIFT} {9} {3} {=}.¶{SHIFT} {AC} turns off, {ON} turns on.
CALC: plug in a value¶Type a function of _x_, press {CALC}.¶Enter a number, {=} to accept, {=} again for the result.¶Press {CALC} again for another number.
Test answers with CALC¶Equation: move all to one side, {CALC} each choice. 0 means it is a root.¶Domain: if Math ERROR appears, that _x_ is not in the domain.
Even or odd function¶{CALC} with _x_ = 5, then _x_ = −5.¶Same results: even.¶Opposite results: odd.¶This is only a quick check, not a proof.
SOLVE: find a root¶Type the equation, = is {ALPHA} {CALC}.¶{SHIFT} {CALC}, enter a guess, {=} {=}.¶It finds one root at a time. Change the guess to find others.
Degree 2, 3, 4 equations¶{MENU} {9} {2}, then the degree.¶Enter each coefficient and {=}, use 0 if missing.¶{=} shows the next root.¶Roots with i are not real.
Systems of equations¶{MENU} {9} {1}, then 2, 3 or 4 unknowns.¶Write as ax + by = c, enter each coefficient and {=}.¶{=} shows the next unknown.
Inequalities¶{MENU} {(−)}, pick the degree and the sign.¶Enter each coefficient, then {=} {=}.¶The unknown is always _x_. If yours is m, write m instead.
Limits at infinity¶+∞: {CALC} _x_ = 10^[10]. −∞: {CALC} _x_ = −10^[10].¶1.999999 means 2.¶A number times 10^[−9] means 0, times 10^[9] means infinity.
Limit at a point¶To 1⁺: {CALC} 1+0.001. To 1⁻: {CALC} 1−0.001.¶Very large is +∞, very negative is −∞.¶(2_x_−3)/(_x_−1) at 1⁺ gives −998, so −∞.
Asymptotes¶Horizontal: limit at infinity.¶Vertical: set the denominator to 0, take the limit there.¶Oblique y = a_x_+b: a = lim f(_x_)/_x_, b = lim (f(_x_)−a_x_).
Derivative at a point¶{SHIFT} {∫}, function, {▶}, value of _x_.¶Example: _x_³ at _x_ = 2 gives 12.¶Test a choice: derivative minus the choice is 0 if right. Try 2 points.
Integrals¶{∫}, function, {▶} lower, {▶} upper, {=}.¶Test a choice: integral minus the choice is 0 if right.¶With sin or cos, use radians.
Table of values¶{MENU} {8}, f(_x_) {=}, leave g(_x_) empty {=}.¶Enter start, end and step.¶Step = (end − start) ÷ 20, or ÷ 44 for more detail.¶No g(_x_): {SHIFT} {MENU} {▼} {▼} {1} {1}.
Max and min by table¶Make a table on the interval, read f(x).¶Largest is near the max, smallest near the min.¶Up then down is a local max, down then up is a local min.
Line through 2 extrema¶Cubic: {MENU} {2}, type y − y’·y” ÷ (18a).¶{CALC}, enter _x_ = i (key {ENG}), {=} {=}.¶Replace i by _x_. 2−2i means y = 2 − 2_x_.
Sums and products¶{SHIFT} {_x_}, term in _x_, {▶} first, {▶} last.¶Example: 1+2+…+100 = 5050.¶{ALPHA} {_x_} gives the product.
Recursive sequences¶{Ans} is the last result.¶u₁ = 1, next = 2 times it plus 1: 1 {=}, 2 {Ans} {+} 1 {=} {=} {=}¶You get 3, 7, 15.
Factorial, nCr, nPr¶Factorial: 5 {SHIFT} {_x_^[−1]} = 120.¶Combinations: 5 {SHIFT} {÷} 2 = 10.¶Permutations: 5 {SHIFT} {×} 2 = 20.¶Larger number first.
Remainder, GCD, LCM¶Remainder: 17 {ALPHA} {■/□} 5 is 3, R 2.¶GCD: {ALPHA} {×}, LCM: {ALPHA} {÷}. Comma is {SHIFT} {)}.¶Prime factors: after the result, press {SHIFT} {° ’ ”}.
Statistics¶Frequency on: {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {1}, each value then {=}. Then {AC} {OPTN} {2}.¶x̄ mean, σ² variance, σ standard deviation. {▼} for median, Q₁, Q₃.
Grouped data¶Frequency on: {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {3} {1}, start, width, groups, {=}.¶{▶} {▶} to the Freq column, fill it in, then {AC} {OPTN} {2}.
Sets¶{MENU} {7} {1}, pick a form, enter set A.¶Enter set B: {OPTN} {1} {2}.¶{SHIFT} {OPTN} for intersection, union, difference.
Constants, units¶{SHIFT} {7} physics and chemistry constants.¶{SHIFT} {8} converts units, like km/h to m/s.
Enter vectors¶{MENU} {5} {1}, {2} (plane) or {3} (space), then the coordinates of VctA.¶{AC} {OPTN} {1} {2} to enter VctB.¶Recall: {OPTN} {3} is VctA, {OPTN} {4} is VctB.
Dot and cross product¶Cross product: VctA {×} VctB.¶Dot product: VctA {OPTN} {▼} {8} VctB.¶They are different, do not mix them up.
Angle between vectors¶{OPTN} {▼} {9} VctA {SHIFT} {)} VctB {)} {=}.¶(1;−2;1) and (−2;1;1) give 120°.¶If the answers have π, use radians.
Points, lines, planes¶{MENU} {sin}, enter points, lines, planes.¶Then {AC} {SHIFT} {OPTN}: 2 intersect, 3 distance.¶In the list, {▶} changes the object.`],
fr:['Bases;Équations;Fonctions;Suites;Géométrie',`
Le guide de M. Hoàng¶{▼} {▲} fiche suivante, précédente. {◀} {▶} autre thème.¶Appuie sur une touche, {CALC} ou {SHIFT} {CALC}, pour voir son rôle.¶{AC} pour quitter.
MENU, SETUP, OPTN¶{MENU} choisit le mode : 5 vecteurs, 6 stats, 8 tableau, 9 équations.¶{SHIFT} {MENU} ouvre les réglages.¶{OPTN} donne les outils du mode.
Changer de langue¶{SHIFT} {MENU} {▲} {3}, puis choisis la langue.¶Le vietnamien est toujours le numéro {1}.
Fractions, racines¶{▼} vers le dénominateur, {▶} pour sortir.¶{SHIFT} {√} racine cubique, {SHIFT} {_x_^[■]} racine n-ième.¶{◀} {▶} pour revenir corriger.
Fraction ou décimal¶Après le résultat, appuie sur {S⇔D}.¶Nombre mixte : {SHIFT} {S⇔D}.¶7/3 devient 2.(3), 2.333333333 et 2⌟1⌟3.
Négatifs, ×10, π, e¶{(−)} est le signe négatif, {−} la soustraction.¶{×10^[x]} va vite : 2 {×10^[x]} 6 = 2 millions.¶{SHIFT} {×10^[x]} donne π, {ALPHA} {×10^[x]} donne e.
Valeur absolue¶{SHIFT} {(} puis tape l'expression.¶Exemple : |−3| = 3.
sin, cos, tan, angles¶Trouver un angle : {SHIFT} {sin}. sin⁻¹(0.5) = 30.¶Pour cot _x_, tape 1 ÷ tan _x_.¶Vérifie D (degrés) ou R (radians) à l'écran.
Degrés ou radians¶{SHIFT} {MENU} {2}, puis {1} degrés ou {2} radians.¶Avec π, prends les radians. Avec 30° ou 45°, les degrés.
Degrés, minutes¶30 {° ’ ”} 15 {° ’ ”} veut dire 30°15’.¶Après le résultat, {° ’ ”} convertit : 30°15’ = 30.25.
Logarithmes¶{log■□} : base, {▶}, nombre. log₂8 = 3.¶{SHIFT} {(−)} est le log de base 10.¶{ln} est de base e. {SHIFT} {ln} donne e^[x].
Mémoires A, B, C¶Après le résultat, {STO} et une touche à lettre. {STO} {(−)} range dans A.¶Rappel : {ALPHA} {(−)}.¶Tout voir : {SHIFT} {STO}.
Cumul avec M+¶{M+} ajoute le résultat à M.¶{SHIFT} {M+} le retire de M.¶Rappel : {ALPHA} {M+}.
Pourcentage, intérêts¶Le signe % est {SHIFT} {Ans}.¶2 millions à 6% par an pendant 5 ans : 2000000×(1+6%)^[5] = 2676451.155.
Arrondir¶{SHIFT} {MENU} {3} {1}, puis le nombre de décimales, par ex. {2}.¶Si c'est une fraction, {S⇔D} jusqu'à 0.33.¶Annuler : {SHIFT} {MENU} {3} {3} {1}.
Effacer, annuler, éteindre¶{DEL} efface, {ALPHA} {DEL} annule. {AC} vide la ligne.¶Tout réinitialiser : {SHIFT} {9} {3} {=}.¶{SHIFT} {AC} éteint, {ON} rallume.
CALC : remplacer x¶Tape une fonction de _x_, puis {CALC}.¶Entre un nombre, {=} pour valider, {=} encore pour le résultat.¶{CALC} à nouveau pour un autre nombre.
Tester avec CALC¶Équation : tout d'un côté, {CALC} chaque choix. 0 : c'est une racine.¶Domaine : si Erreur math s'affiche, ce _x_ n'est pas dans le domaine.
Fonction paire, impaire¶{CALC} avec _x_ = 5, puis _x_ = −5.¶Résultats égaux : paire.¶Résultats opposés : impaire.¶C'est un test rapide, pas une preuve.
SOLVE : une racine¶Tape l'équation, = est {ALPHA} {CALC}.¶{SHIFT} {CALC}, une valeur proche, {=} {=}.¶Une seule racine à la fois. Change la valeur pour trouver les autres.
Équations degré 2, 3, 4¶{MENU} {9} {2}, puis le degré.¶Chaque coefficient puis {=}, 0 s'il manque.¶{=} montre la racine suivante.¶Une racine avec i n'est pas réelle.
Systèmes d'équations¶{MENU} {9} {1}, puis 2, 3 ou 4 inconnues.¶Écris ax + by = c, entre chaque coefficient puis {=}.¶{=} montre l'inconnue suivante.
Inéquations¶{MENU} {(−)}, choisis le degré et le signe.¶Entre les coefficients, puis {=} {=}.¶L'inconnue est toujours _x_. Si c'est m, écris m dans ta réponse.
Limites à l'infini¶+∞ : {CALC} _x_ = 10^[10]. −∞ : {CALC} _x_ = −10^[10].¶1.999999 veut dire 2.¶Un nombre fois 10^[−9] vaut 0, fois 10^[9] vaut l'infini.
Limite en un point¶En 1⁺ : {CALC} 1+0.001. En 1⁻ : {CALC} 1−0.001.¶Très grand : +∞, très négatif : −∞.¶(2_x_−3)/(_x_−1) en 1⁺ donne −998, donc −∞.
Asymptotes¶Horizontale : limite à l'infini.¶Verticale : dénominateur = 0, limite en ce point.¶Oblique y = a_x_+b : a = lim f(_x_)/_x_, b = lim (f(_x_)−a_x_).
Nombre dérivé¶{SHIFT} {∫}, fonction, {▶}, valeur de _x_.¶Exemple : _x_³ en _x_ = 2 donne 12.¶Tester : dérivée moins le choix = 0 si c'est juste. Essaie 2 points.
Intégrales¶{∫}, fonction, {▶} borne basse, {▶} haute, {=}.¶Tester : intégrale moins le choix = 0 si c'est juste.¶Avec sin ou cos, prends les radians.
Tableau de valeurs¶{MENU} {8}, f(_x_) {=}, laisse g(_x_) vide {=}.¶Entre le début, la fin et le pas.¶Pas = (fin − début) ÷ 20, ou ÷ 44.¶Sans g(_x_) : {SHIFT} {MENU} {▼} {▼} {1} {1}.
Max et min au tableau¶Fais le tableau sur l'intervalle, lis f(x).¶Le plus grand est proche du max, le plus petit du min.¶Monte puis descend : max local. Descend puis monte : min local.
Droite des 2 extrema¶Degré 3 : {MENU} {2}, y − y’·y” ÷ (18a).¶{CALC}, entre _x_ = i (touche {ENG}), {=} {=}.¶Remplace i par _x_. 2−2i donne y = 2 − 2_x_.
Sommes et produits¶{SHIFT} {_x_}, terme en _x_, {▶} début, {▶} fin.¶Exemple : 1+2+…+100 = 5050.¶{ALPHA} {_x_} donne le produit.
Suites récurrentes¶{Ans} est le dernier résultat.¶u₁ = 1, suivant = 2 fois plus 1 : 1 {=}, 2 {Ans} {+} 1 {=} {=} {=}¶On obtient 3, 7, 15.
Factorielle, nCr, nPr¶Factorielle : 5 {SHIFT} {_x_^[−1]} = 120.¶Combinaisons : 5 {SHIFT} {÷} 2 = 10.¶Arrangements : 5 {SHIFT} {×} 2 = 20.¶Le plus grand nombre d'abord.
Reste, PGCD, PPCM¶Reste : 17 {ALPHA} {■/□} 5 donne 3, R 2.¶PGCD : {ALPHA} {×}, PPCM : {ALPHA} {÷}. Virgule : {SHIFT} {)}.¶Facteurs premiers : après le résultat, {SHIFT} {° ’ ”}.
Statistiques¶Effectifs : {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {1}, chaque valeur puis {=}. Ensuite {AC} {OPTN} {2}.¶x̄ moyenne, σ² variance, σ écart type. {▼} pour médiane, Q₁, Q₃.
Données groupées¶Effectifs : {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {3} {1}, début, amplitude, nombre de classes, {=}.¶{▶} {▶} vers la colonne Eff., remplis, puis {AC} {OPTN} {2}.
Ensembles¶{MENU} {7} {1}, choisis la forme, entre A.¶Entrer B : {OPTN} {1} {2}.¶{SHIFT} {OPTN} pour intersection, union, différence.
Constantes, unités¶{SHIFT} {7} constantes de physique et chimie.¶{SHIFT} {8} convertit, par ex. km/h en m/s.
Entrer des vecteurs¶{MENU} {5} {1}, {2} (plan) ou {3} (espace), puis les coordonnées de VctA.¶{AC} {OPTN} {1} {2} pour entrer VctB.¶Rappel : {OPTN} {3} VctA, {OPTN} {4} VctB.
Produits de vecteurs¶Produit vectoriel : VctA {×} VctB.¶Produit scalaire : VctA {OPTN} {▼} {8} VctB.¶Ne les confonds pas.
Angle de deux vecteurs¶{OPTN} {▼} {9} VctA {SHIFT} {)} VctB {)} {=}.¶(1;−2;1) et (−2;1;1) donnent 120°.¶Si les réponses ont π, prends les radians.
Points, droites, plans¶{MENU} {sin}, entre points, droites, plans.¶Puis {AC} {SHIFT} {OPTN} : 2 intersection, 3 distance.¶Dans la liste, {▶} change l'objet.`],
ja:['基本;方程式;関数;数列・確率;図形',`
ホアン先生のガイド¶{▼} {▲} 次・前のページ。{◀} {▶} 別の分野。¶{CALC} や {SHIFT} {CALC} など、キーを押すとその働きが分かります。¶{AC} で終了。
MENU・SETUP・OPTN¶{MENU} 計算モード：5ベクトル、6統計、8数表、9方程式。¶{SHIFT} {MENU} 設定を開く。¶{OPTN} そのモード専用の機能。
言語を変える¶{SHIFT} {MENU} {▲} {3} を押して言語を選ぶ。¶ベトナム語はいつも {1} 番。
分数・根号・累乗¶{▼} で分母へ、{▶} で枠の外へ。¶{SHIFT} {√} は3乗根、{SHIFT} {_x_^[■]} はn乗根。¶{◀} {▶} で戻って直せます。
分数と小数の切り替え¶答えが出たら {S⇔D} を押す。¶帯分数：{SHIFT} {S⇔D}。¶7/3は2.(3)、2.333333333、2⌟1⌟3になる。
負の数・×10・π・e¶{(−)} は負の符号、{−} は引き算。¶2 {×10^[x]} 6 で200万。¶{SHIFT} {×10^[x]} でπ、{ALPHA} {×10^[x]} でe。
絶対値¶{SHIFT} {(} を押して中の式を入力。¶例：|−3| = 3。
三角関数と角度¶角度を求める：{SHIFT} {sin}。sin⁻¹(0.5) = 30。¶cot _x_ は 1 ÷ tan _x_ と入力。¶先に画面のD（度）かR（ラジアン）を確認。
度とラジアン¶{SHIFT} {MENU} {2}、{1} 度、{2} ラジアン。¶πのある角はラジアン、30°や45°は度で計算。
度・分・秒¶30 {° ’ ”} 15 {° ’ ”} で30°15’。¶答えのあと {° ’ ”} で切り替え：30°15’ = 30.25。
対数¶{log■□}：底、{▶}、真数。log₂8 = 3。¶{SHIFT} {(−)} は常用対数（底10）。¶{ln} は底e。{SHIFT} {ln} でe^[x]。
A・B・Cに保存¶答えのあと {STO} と文字のキー。{STO} {(−)} でAに保存。¶呼び出し：{ALPHA} {(−)}。¶一覧：{SHIFT} {STO}。
M+で合計する¶{M+} 答えをMに足す。¶{SHIFT} {M+} Mから引く。¶呼び出し：{ALPHA} {M+}。
百分率と複利¶% は {SHIFT} {Ans}。¶200万を年利6%で5年：2000000×(1+6%)^[5] = 2676451.155。
小数の桁数を決める¶{SHIFT} {MENU} {3} {1} のあと桁数、例えば {2}。¶分数のままなら0.33が出るまで {S⇔D}。¶元に戻す：{SHIFT} {MENU} {3} {3} {1}。
消去・元に戻す・電源¶{DEL} 1つ消す、{ALPHA} {DEL} 元に戻す。{AC} 全部消す。¶初期化：{SHIFT} {9} {3} {=}。¶{SHIFT} {AC} 電源オフ、{ON} オン。
CALC：値を代入¶_x_ の式を入力して {CALC}。¶数を入力、{=} で決定、もう一度 {=} で答え。¶もう一度 {CALC} で別の数を代入。
CALCで選択肢を確認¶方程式：すべて左辺に移し、選択肢を {CALC}。0なら解。¶定義域：数学エラーが出たら、その _x_ は定義域の外。
偶関数か奇関数か¶_x_ = 5 と _x_ = −5 で {CALC}。¶同じ値：偶関数。¶符号だけ逆：奇関数。¶これは確認用で、証明ではありません。
SOLVE：解を探す¶式を入力。= は {ALPHA} {CALC}。¶{SHIFT} {CALC}、予想の値、{=} {=}。¶1回に1つの解。予想の値を変えて別の解を探す。
2次・3次・4次方程式¶{MENU} {9} {2} のあと次数。¶係数を入れて {=}、ない項は0。¶{=} で次の解。¶iを含む解は実数解ではない。
連立方程式¶{MENU} {9} {1} のあと未知数の数2、3、4。¶ax + by = c の形にして、係数ごとに {=}。¶{=} で次の未知数。
不等式¶{MENU} {(−)}、次数と不等号を選ぶ。¶係数を入力して {=} {=}。¶未知数はいつも _x_。問題がmなら、答えはmで書く。
無限大での極限¶+∞：_x_ = 10^[10] で {CALC}。−∞：_x_ = −10^[10] で {CALC}。¶1.999999は2と読む。¶10^[−9]倍は0、10^[9]倍は無限大と読む。
ある点での極限¶1⁺：1+0.001で {CALC}。1⁻：1−0.001で {CALC}。¶とても大きい：+∞、とても小さい負：−∞。¶(2_x_−3)/(_x_−1) は1⁺で−998、つまり−∞。
漸近線¶水平：無限大での極限。¶垂直：分母 = 0 の点での極限。¶斜め y = a_x_+b：a = lim f(_x_)/_x_、b = lim (f(_x_)−a_x_)。
微分係数¶{SHIFT} {∫}、関数、{▶}、_x_ の値。¶例：_x_³ は _x_ = 2 で12。¶選択肢の確認：微分係数から引いて0なら正しい。2点で試そう。
定積分¶{∫}、関数、{▶} 下端、{▶} 上端、{=}。¶選択肢の確認：積分から引いて0なら正しい。¶sin、cosがあるときはラジアン。
数表（TABLE）¶{MENU} {8}、f(_x_) {=}、g(_x_) は空で {=}。¶開始、終了、間隔を入力。¶間隔 = (終了 − 開始) ÷ 20、細かくは ÷ 44。¶g(_x_) なし：{SHIFT} {MENU} {▼} {▼} {1} {1}。
数表で最大・最小¶区間で数表を作り、f(x)を見る。¶一番大きい値が最大値、小さい値が最小値に近い。¶増えて減れば極大、減って増えれば極小。
2つの極値点を通る直線¶3次関数：{MENU} {2}、y − y’·y” ÷ (18a)。¶{CALC}、_x_ = i（{ENG} キー）、{=} {=}。¶iを _x_ に変える。2−2iなら y = 2 − 2_x_。
数列の和と積¶{SHIFT} {_x_}、_x_ の式、{▶} 最初、{▶} 最後。¶例：1+2+…+100 = 5050。¶{ALPHA} {_x_} は積。
漸化式¶{Ans} は直前の答え。¶u₁ = 1、次の項は2倍して1を足す：1 {=}、2 {Ans} {+} 1 {=} {=} {=}¶3、7、15と出る。
階乗・組合せ・順列¶階乗：5 {SHIFT} {_x_^[−1]} = 120。¶組合せ：5 {SHIFT} {÷} 2 = 10。¶順列：5 {SHIFT} {×} 2 = 20。¶大きい数を先に入力。
余り・最大公約数¶余り：17 {ALPHA} {■/□} 5 は3余り2。¶最大公約数 {ALPHA} {×}、最小公倍数 {ALPHA} {÷}。コンマは {SHIFT} {)}。¶素因数分解：答えのあと {SHIFT} {° ’ ”}。
統計¶度数オン：{SHIFT} {MENU} {▼} {3} {1}。¶{MENU} {6} {1}、値ごとに {=}。そのあと {AC} {OPTN} {2}。¶x̄ 平均、σ² 分散、σ 標準偏差。{▼} で中央値、Q₁、Q₃。
階級データ¶度数オン：{SHIFT} {MENU} {▼} {3} {1}。¶{MENU} {6} {3} {1}、開始値、階級幅、階級数、{=}。¶{▶} {▶} で度数の列へ。入力後 {AC} {OPTN} {2}。
集合¶{MENU} {7} {1}、形を選んで集合Aを入力。¶集合B：{OPTN} {1} {2}。¶{SHIFT} {OPTN} で共通部分、和集合、差集合。
定数と単位換算¶{SHIFT} {7} 物理・化学の定数。¶{SHIFT} {8} 単位換算、例えばkm/hからm/s。
ベクトルの入力¶{MENU} {5} {1}、{2}（平面）か {3}（空間）、VctAの成分を入力。¶{AC} {OPTN} {1} {2} でVctBを入力。¶呼び出し：{OPTN} {3} VctA、{OPTN} {4} VctB。
内積と外積¶外積：VctA {×} VctB。¶内積：VctA {OPTN} {▼} {8} VctB。¶違う計算なので、間違えないように。
ベクトルのなす角¶{OPTN} {▼} {9} VctA {SHIFT} {)} VctB {)} {=}。¶(1;−2;1) と (−2;1;1) は120°。¶選択肢にπがあればラジアンにする。
点・直線・平面¶{MENU} {sin}、点、直線、平面を入力。¶そのあと {AC} {SHIFT} {OPTN}：2位置関係、3距離。¶一覧では {▶} で図形を変える。`],
zh:['基础;方程;函数;数列概率;几何',`
黄老师的指南¶{▼} {▲} 下一条、上一条。{◀} {▶} 换主题。¶按任意键，如 {CALC} 或 {SHIFT} {CALC}，就能看到它的用法。¶{AC} 退出。
MENU、SETUP、OPTN¶{MENU} 选择模式：5向量，6统计，8表格，9方程。¶{SHIFT} {MENU} 打开设置。¶{OPTN} 显示该模式的专用功能。
更换语言¶按 {SHIFT} {MENU} {▲} {3}，再选择语言。¶越南语永远是 {1} 号。
分数、根号、乘方¶{▼} 到分母，{▶} 离开方框。¶{SHIFT} {√} 立方根，{SHIFT} {_x_^[■]} n次方根。¶用 {◀} {▶} 移回去修改。
分数与小数互换¶得出结果后按 {S⇔D}。¶带分数：{SHIFT} {S⇔D}。¶7/3可变为2.(3)、2.333333333、2⌟1⌟3。
负数、×10、π、e¶{(−)} 是负号，{−} 是减号。¶2 {×10^[x]} 6 就是200万。¶{SHIFT} {×10^[x]} 得π，{ALPHA} {×10^[x]} 得e。
绝对值¶按 {SHIFT} {(}，再输入里面的式子。¶例：|−3| = 3。
三角函数与求角¶求角：{SHIFT} {sin}。sin⁻¹(0.5) = 30。¶cot _x_ 输入为 1 ÷ tan _x_。¶先看屏幕是D（角度）还是R（弧度）。
角度与弧度¶{SHIFT} {MENU} {2}，{1} 角度，{2} 弧度。¶含π的角用弧度，30°、45°用角度。
度、分、秒¶30 {° ’ ”} 15 {° ’ ”} 就是30°15’。¶得出结果后按 {° ’ ”} 互换：30°15’ = 30.25。
对数¶{log■□}：底数，{▶}，真数。log₂8 = 3。¶{SHIFT} {(−)} 是以10为底的对数。¶{ln} 以e为底。{SHIFT} {ln} 得e^[x]。
存入A、B、C¶得出结果后按 {STO} 和字母键。{STO} {(−)} 存入A。¶调用：{ALPHA} {(−)}。¶查看全部：{SHIFT} {STO}。
用M+累加¶{M+} 把结果加到M。¶{SHIFT} {M+} 从M中减去。¶调用：{ALPHA} {M+}。
百分数与复利¶% 是 {SHIFT} {Ans}。¶200万，年利率6%，存5年：2000000×(1+6%)^[5] = 2676451.155。
保留小数位数¶{SHIFT} {MENU} {3} {1}，再按位数，如 {2}。¶若仍是分数，按 {S⇔D} 直到出现0.33。¶恢复：{SHIFT} {MENU} {3} {3} {1}。
删除、撤销、关机¶{DEL} 删除一处，{ALPHA} {DEL} 撤销。{AC} 清除整行。¶全部重置：{SHIFT} {9} {3} {=}。¶{SHIFT} {AC} 关机，{ON} 开机。
CALC：代入数值¶输入含 _x_ 的式子，按 {CALC}。¶输入数，{=} 确认，再按 {=} 得结果。¶再按 {CALC} 可代入别的数。
用CALC检验选项¶方程：全部移到一边，逐个选项 {CALC}。得0就是根。¶定义域：出现数学错误，说明该 _x_ 不在定义域内。
奇函数还是偶函数¶用 _x_ = 5 和 _x_ = −5 各 {CALC} 一次。¶结果相等：偶函数。¶结果相反：奇函数。¶这只是快速检验，不是证明。
SOLVE：求一个根¶输入方程，= 是 {ALPHA} {CALC}。¶{SHIFT} {CALC}，输入估计值，{=} {=}。¶每次只求一个根，换估计值再求别的根。
二、三、四次方程¶{MENU} {9} {2}，再按次数。¶每个系数后按 {=}，缺项输入0。¶{=} 看下一个根。¶含i的根不是实数根。
方程组¶{MENU} {9} {1}，再按未知数个数2、3或4。¶化成 ax + by = c，每个系数后按 {=}。¶{=} 看下一个未知数。
不等式¶{MENU} {(−)}，选择次数和符号。¶输入各系数，再按 {=} {=}。¶未知数总是 _x_。题目问m，就把答案写成m。
无穷远处的极限¶+∞：{CALC} _x_ = 10^[10]。−∞：{CALC} _x_ = −10^[10]。¶1.999999就是2。¶乘以10^[−9]看作0，乘以10^[9]看作无穷大。
某一点的极限¶趋于1⁺：{CALC} 1+0.001。趋于1⁻：{CALC} 1−0.001。¶很大的正数是+∞，很大的负数是−∞。¶(2_x_−3)/(_x_−1) 在1⁺得−998，即−∞。
求渐近线¶水平：求无穷远处的极限。¶垂直：令分母为0，求该点的极限。¶斜 y = a_x_+b：a = lim f(_x_)/_x_，b = lim (f(_x_)−a_x_)。
某点的导数¶{SHIFT} {∫}，函数，{▶}，_x_ 的值。¶例：_x_³ 在 _x_ = 2 得12。¶检验选项：导数减去选项得0就对。最好试2个点。
定积分¶{∫}，函数，{▶} 下限，{▶} 上限，{=}。¶检验选项：积分减去选项得0就对。¶含sin、cos时先改成弧度。
函数表格（TABLE）¶{MENU} {8}，f(_x_) {=}，g(_x_) 留空 {=}。¶输入起始、终止、步长。¶步长 = (终止 − 起始) ÷ 20，更细用 ÷ 44。¶关闭g(_x_)：{SHIFT} {MENU} {▼} {▼} {1} {1}。
用表格求最值¶在给定区间列表，看f(x)一列。¶最大的数接近最大值，最小的接近最小值。¶先增后减有极大值，先减后增有极小值。
过两个极值点的直线¶三次函数：{MENU} {2}，y − y’·y” ÷ (18a)。¶{CALC}，输入 _x_ = i（{ENG} 键），{=} {=}。¶把i换成 _x_。2−2i即 y = 2 − 2_x_。
数列求和与求积¶{SHIFT} {_x_}，含 _x_ 的通项，{▶} 首，{▶} 末。¶例：1+2+…+100 = 5050。¶{ALPHA} {_x_} 求积。
递推数列¶{Ans} 是上一个结果。¶u₁ = 1，后项是前项的2倍加1：1 {=}，2 {Ans} {+} 1 {=} {=} {=}¶依次得3、7、15。
阶乘、组合、排列¶阶乘：5 {SHIFT} {_x_^[−1]} = 120。¶组合：5 {SHIFT} {÷} 2 = 10。¶排列：5 {SHIFT} {×} 2 = 20。¶先按大数，后按小数。
余数与公约数¶余数：17 {ALPHA} {■/□} 5 得3余2。¶最大公约数 {ALPHA} {×}，最小公倍数 {ALPHA} {÷}。逗号是 {SHIFT} {)}。¶分解质因数：得出结果后按 {SHIFT} {° ’ ”}。
统计¶打开频数：{SHIFT} {MENU} {▼} {3} {1}。¶{MENU} {6} {1}，每个数后按 {=}。然后 {AC} {OPTN} {2}。¶x̄ 平均数，σ² 方差，σ 标准差。{▼} 看中位数、Q₁、Q₃。
分组数据¶打开频数：{SHIFT} {MENU} {▼} {3} {1}。¶{MENU} {6} {3} {1}，起始值、组距、组数，{=}。¶{▶} {▶} 到频数列，填好后按 {AC} {OPTN} {2}。
集合¶{MENU} {7} {1}，选择形式，输入集合A。¶输入集合B：{OPTN} {1} {2}。¶{SHIFT} {OPTN} 求交集、并集、差集。
常数与单位换算¶{SHIFT} {7} 物理、化学常数。¶{SHIFT} {8} 单位换算，如km/h换成m/s。
输入向量¶{MENU} {5} {1}，{2}（平面）或 {3}（空间），输入VctA的坐标。¶{AC} {OPTN} {1} {2} 输入VctB。¶调用：{OPTN} {3} 是VctA，{OPTN} {4} 是VctB。
数量积与向量积¶向量积：VctA {×} VctB。¶数量积：VctA {OPTN} {▼} {8} VctB。¶两种运算不同，别按错。
两向量的夹角¶{OPTN} {▼} {9} VctA {SHIFT} {)} VctB {)} {=}。¶(1;−2;1) 与 (−2;1;1) 得120°。¶选项含π时先改成弧度。
点、直线、平面¶{MENU} {sin}，输入点、直线、平面。¶然后 {AC} {SHIFT} {OPTN}：2位置关系，3距离。¶在列表中按 {▶} 更换图形。`],
ko:['기본;방정식;함수;수열·확률;기하',`
호앙 선생님의 가이드¶{▼} {▲} 다음·이전 항목. {◀} {▶} 다른 주제.¶{CALC} 나 {SHIFT} {CALC} 처럼 아무 키나 누르면 그 기능을 볼 수 있어요.¶{AC} 나가기.
MENU, SETUP, OPTN¶{MENU} 모드 선택: 5 벡터, 6 통계, 8 표, 9 방정식.¶{SHIFT} {MENU} 설정 열기.¶{OPTN} 모드별 전용 기능.
언어 바꾸기¶{SHIFT} {MENU} {▲} {3} 을 누르고 언어를 선택해요.¶베트남어는 항상 {1} 번.
분수, 근호, 거듭제곱¶{▼} 분모로, {▶} 칸 밖으로.¶{SHIFT} {√} 세제곱근, {SHIFT} {_x_^[■]} n제곱근.¶{◀} {▶} 로 돌아가 고쳐요.
분수와 소수 바꾸기¶결과가 나오면 {S⇔D} 를 눌러요.¶대분수: {SHIFT} {S⇔D}.¶7/3은 2.(3), 2.333333333, 2⌟1⌟3으로 바뀌어요.
음수, ×10, π, e¶{(−)} 는 음수 부호, {−} 는 뺄셈.¶2 {×10^[x]} 6 은 200만.¶{SHIFT} {×10^[x]} 는 π, {ALPHA} {×10^[x]} 는 e.
절댓값¶{SHIFT} {(} 를 누르고 식을 입력해요.¶예: |−3| = 3.
삼각함수와 각¶각 구하기: {SHIFT} {sin}. sin⁻¹(0.5) = 30.¶cot _x_ 는 1 ÷ tan _x_ 로 입력.¶먼저 화면의 D(도)나 R(라디안)을 확인해요.
도와 라디안¶{SHIFT} {MENU} {2}, {1} 도, {2} 라디안.¶π가 있는 각은 라디안, 30°나 45°는 도.
도, 분, 초¶30 {° ’ ”} 15 {° ’ ”} 는 30°15’.¶결과 뒤에 {° ’ ”} 로 바꿔요: 30°15’ = 30.25.
로그¶{log■□}: 밑, {▶}, 진수. log₂8 = 3.¶{SHIFT} {(−)} 는 상용로그(밑 10).¶{ln} 은 밑이 e. {SHIFT} {ln} 은 e^[x].
A, B, C에 저장¶결과 뒤에 {STO} 와 문자 키. {STO} {(−)} 는 A에 저장.¶불러오기: {ALPHA} {(−)}.¶전체 보기: {SHIFT} {STO}.
M+로 누적하기¶{M+} 결과를 M에 더해요.¶{SHIFT} {M+} M에서 빼요.¶불러오기: {ALPHA} {M+}.
백분율과 복리¶% 는 {SHIFT} {Ans}.¶200만, 연이율 6%, 5년: 2000000×(1+6%)^[5] = 2676451.155.
소수 자리 정하기¶{SHIFT} {MENU} {3} {1} 뒤에 자릿수, 예: {2}.¶아직 분수이면 0.33이 나올 때까지 {S⇔D}.¶되돌리기: {SHIFT} {MENU} {3} {3} {1}.
지우기, 되돌리기, 끄기¶{DEL} 하나 지우기, {ALPHA} {DEL} 되돌리기. {AC} 모두 지우기.¶초기화: {SHIFT} {9} {3} {=}.¶{SHIFT} {AC} 끄기, {ON} 켜기.
CALC: 값 대입하기¶_x_ 의 식을 입력하고 {CALC}.¶수를 입력하고 {=} 확인, 다시 {=} 결과.¶다시 {CALC} 를 누르면 다른 수를 대입해요.
CALC로 보기 확인¶방정식: 모두 한쪽으로 옮기고 보기마다 {CALC}. 0이면 근.¶정의역: 수학 오류가 나오면 그 _x_ 는 정의역 밖이에요.
우함수와 기함수¶_x_ = 5, _x_ = −5 로 {CALC}.¶결과가 같으면 우함수.¶부호만 반대이면 기함수.¶빠른 확인일 뿐 증명은 아니에요.
SOLVE: 근 찾기¶방정식 입력, = 는 {ALPHA} {CALC}.¶{SHIFT} {CALC}, 예상값, {=} {=}.¶한 번에 근 하나. 예상값을 바꿔 다른 근을 찾아요.
2차, 3차, 4차방정식¶{MENU} {9} {2} 뒤에 차수.¶계수마다 {=}, 없는 항은 0.¶{=} 다음 근.¶i가 있는 근은 실근이 아니에요.
연립방정식¶{MENU} {9} {1} 뒤에 미지수 개수 2, 3, 4.¶ax + by = c 꼴로 쓰고 계수마다 {=}.¶{=} 다음 미지수.
부등식¶{MENU} {(−)}, 차수와 부등호 선택.¶계수를 입력하고 {=} {=}.¶미지수는 항상 _x_. 문제가 m이면 답을 m으로 써요.
무한대에서의 극한¶+∞: {CALC} _x_ = 10^[10]. −∞: {CALC} _x_ = −10^[10].¶1.999999는 2로 읽어요.¶10^[−9]배는 0, 10^[9]배는 무한대로 읽어요.
한 점에서의 극한¶1⁺: {CALC} 1+0.001. 1⁻: {CALC} 1−0.001.¶아주 크면 +∞, 아주 작은 음수면 −∞.¶(2_x_−3)/(_x_−1) 은 1⁺에서 −998, 즉 −∞.
점근선¶수평: 무한대에서의 극한.¶수직: 분모 = 0인 점에서의 극한.¶사선 y = a_x_+b: a = lim f(_x_)/_x_, b = lim (f(_x_)−a_x_).
미분계수¶{SHIFT} {∫}, 함수, {▶}, _x_ 의 값.¶예: _x_³ 은 _x_ = 2 에서 12.¶보기 확인: 미분계수에서 보기를 빼서 0이면 정답. 2개 점에서 해 봐요.
정적분¶{∫}, 함수, {▶} 아래끝, {▶} 위끝, {=}.¶보기 확인: 적분에서 보기를 빼서 0이면 정답.¶sin, cos이 있으면 라디안으로.
함수표(TABLE)¶{MENU} {8}, f(_x_) {=}, g(_x_) 는 비우고 {=}.¶시작, 끝, 간격을 입력해요.¶간격 = (끝 − 시작) ÷ 20, 자세히는 ÷ 44.¶g(_x_) 끄기: {SHIFT} {MENU} {▼} {▼} {1} {1}.
표로 최대·최소 찾기¶구간에서 표를 만들고 f(x)를 봐요.¶가장 큰 값이 최댓값, 작은 값이 최솟값에 가까워요.¶증가 후 감소는 극대, 감소 후 증가는 극소.
두 극점을 지나는 직선¶삼차함수: {MENU} {2}, y − y’·y” ÷ (18a).¶{CALC}, _x_ = i ({ENG} 키), {=} {=}.¶i를 _x_ 로 바꿔요. 2−2i는 y = 2 − 2_x_.
수열의 합과 곱¶{SHIFT} {_x_}, _x_ 의 식, {▶} 처음, {▶} 끝.¶예: 1+2+…+100 = 5050.¶{ALPHA} {_x_} 는 곱.
점화식¶{Ans} 는 바로 앞 결과.¶u₁ = 1, 다음 항은 2배 더하기 1: 1 {=}, 2 {Ans} {+} 1 {=} {=} {=}¶3, 7, 15가 나와요.
계승, 조합, 순열¶계승: 5 {SHIFT} {_x_^[−1]} = 120.¶조합: 5 {SHIFT} {÷} 2 = 10.¶순열: 5 {SHIFT} {×} 2 = 20.¶큰 수를 먼저 눌러요.
나머지, 공약수, 공배수¶나머지: 17 {ALPHA} {■/□} 5 는 3, 나머지 2.¶최대공약수 {ALPHA} {×}, 최소공배수 {ALPHA} {÷}. 쉼표는 {SHIFT} {)}.¶소인수분해: 결과 뒤에 {SHIFT} {° ’ ”}.
통계¶도수 켜기: {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {1}, 값마다 {=}. 그다음 {AC} {OPTN} {2}.¶x̄ 평균, σ² 분산, σ 표준편차. {▼} 중앙값, Q₁, Q₃.
계급 자료¶도수 켜기: {SHIFT} {MENU} {▼} {3} {1}.¶{MENU} {6} {3} {1}, 시작값, 너비, 계급수, {=}.¶{▶} {▶} 도수 열로 가서 입력하고 {AC} {OPTN} {2}.
집합¶{MENU} {7} {1}, 형태를 고르고 집합 A 입력.¶집합 B 입력: {OPTN} {1} {2}.¶{SHIFT} {OPTN} 교집합, 합집합, 차집합.
상수와 단위 변환¶{SHIFT} {7} 물리·화학 상수.¶{SHIFT} {8} 단위 변환, 예: km/h를 m/s로.
벡터 입력¶{MENU} {5} {1}, {2} (평면) 또는 {3} (공간), VctA의 성분 입력.¶{AC} {OPTN} {1} {2} VctB 입력.¶불러오기: {OPTN} {3} VctA, {OPTN} {4} VctB.
내적과 외적¶외적: VctA {×} VctB.¶내적: VctA {OPTN} {▼} {8} VctB.¶서로 다른 계산이니 헷갈리지 마세요.
두 벡터의 사잇각¶{OPTN} {▼} {9} VctA {SHIFT} {)} VctB {)} {=}.¶(1;−2;1)과 (−2;1;1)은 120°.¶보기에 π가 있으면 라디안으로 바꿔요.
점, 직선, 평면¶{MENU} {sin}, 점, 직선, 평면을 입력.¶그다음 {AC} {SHIFT} {OPTN}: 2 위치 관계, 3 거리.¶목록에서 {▶} 로 도형을 바꿔요.`]};
const ra = {}, hang = CHU.trim().split('\n').map(l=>l.split('|'));
Object.keys(HD).forEach((k,i)=>{ ra[k] = {chu:Object.fromEntries(hang.map(h=>[h[0],h[i+1]])), nhom:HD[k][0].split(';'), hd:HD[k][1].trim().split('\n').map(l=>l.split('¶'))}; });
return ra;
})();
