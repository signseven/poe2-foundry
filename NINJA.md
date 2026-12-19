# 忍者构筑 · P2F 0.2.1 本地扩展

在 http://127.0.0.1:8767/ 左侧「构筑中心」导入 .build。统一入口会自动识别格式并生成 BuildDocument v1；旧的两个编辑器入口仍隐藏保留供兼容调用。也可以在天赋规划器「导入构筑」里选 .build 文件。原有的规划器 JSON 保持原入口。

1. 选择文件或把文件拖入编辑窗口。文件在浏览器内读取，不上传到模型、网络或服务端。仅支持 UTF-8 JSON（可带 BOM），上限 10 MB；不是 PoB 代码、XML 或其他二进制存档。
2. 在「概览」修改名称、作者与升华 ID。升华变更不自动删掉原来节点。等级、装备等只以文件中的实际字段为准。
3. 在「技能连线」里选择主技能组，可更换、增删、调序主技能与辅助。使用中文名、英文名、效果或 ID 搜索。支持手动填写 ID。以 Metadata/Items/Gem 或 Metadata/Items/Gems 开头的路径不能相互替换。
4. 在「天赋与奖励」按 ID、名称、效果筛选并逐条修改。任务奖励不算作天赋树点数。图谱显示有坐标的节点，滚轮缩放、拖动平移，点击节点查看详情，通过右侧按钮加入或移除。与原工作台规划器分开存储，不会自动清掉未连接节点。
5. 「完整 JSON」可修改其他字段。校验后应用，可撤销、重做及还原原档。关闭编辑窗口不会清空当前文档；刷新或关闭网页前务必另存。本扩展没有自动保存，不要只依赖浏览器的离开提示。
6. 「另存 .build」由浏览器下载带“编辑版”后缀的副本。未改动时直接返回原文件文本；有改动时使用两空格格式重新序列化。保留未知字段及未匹配 ID。只校验 JSON 结构，不保证游戏内分配合法、资源可用或服务端接受。建议另外保留原始文件。

## 维护

扩展使用 assets/ninja-{codec.js,editor.js,editor.css,index.json} 与 web_ui.html 的入口，不需要安装 Python 依赖。内置更新器可能覆盖入口、聊天和无控制台启动补丁。更新前先备份，跨版本时只合并修改，不要将 v0.2.1 整包覆盖到新版本。

天赋索引基于本地 P2F raw_tree_tw_1.0、poe2_passives 数据；中文宝石名称、图标和描述来自本地 P2F。宝石 gameId 英文映射来源：[Path of Building Community · PoE2 Gems.lua](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/dev/src/Data/Gems.lua)（Gem data © Grinding Gear Games）。仅将数据解析为离线索引，不运行 Lua。若需重建，将对应数据放到 cache/ninja-gems-api.lua，运行 `python tools/build_ninja_catalog.py`。有些任务 ID 仅提供便于查找的简短标签，准确值以原始 ID 为准。

从项目根目录运行 `node tests/ninja_codec.test.cjs "存档的完整路径"` 可验证格式及未修改时的往返一致性。推荐新版 Chrome 或 Edge。
