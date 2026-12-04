# 设备资料

已校对段落在 programs，每项 clauses 的一个翻译可有 short 选项。号码按一个不可拆的 span 编排。baseDir=rtl 的段落以从右向左阅读，数字保留自身阿拉伯数字序，不允许把数字倒排。字体 glyphs.json 加载小尺寸点阵，每字符是 5×7 的行位图，空格有间隔。不在该 fontGroup 的字符属于不可显示的字形，不得擅自省略。用实际像素矩形（左闭右开）说明 tx payload 与实显，默认字形间隔一像素。
设备 full 不能部分刷新，预计 blackoutMs 是可测的空白时间。tile 可独立写矩形，但 ghostLimit 是同一面可以继续局刷形成可读新图案的连续次数。屏面可报告 regional-shown、full-visible 或 blackout，旧 e-paper 断电前显示被物理保留。show facts 带 panel、boot、实际区域和字符的本地段落标识，covered 必须为现场事实。lanes 定义哪些面可由同一队列清晰看见，以及受理当前需要的条件。
