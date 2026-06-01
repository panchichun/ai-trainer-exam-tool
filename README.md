# 人工智能训练师刷题学习工具

打开 `index.html` 即可使用，不需要安装依赖。

题干、选项和答案来自原始题库；页面里的“题目在问什么、做题抓手、例子、选项解释”是按术语规则生成的辅助理解内容。遇到题库自带解析时，工具会在“原题解析”里显示。

## 怎么学

1. 先在左侧选择一个知识模块。
2. 读题后先自己判断答案。
3. 点击“显示答案”，看每个选项为什么对或错。
4. 对不稳的题点击“标为模糊”，做错的题点击“加入错题”。
5. 复习时在左侧“学习状态”中只看模糊题或错题。

## 文件说明

- `index.html`：刷题工具入口。
- `questions.js`：从附件题库转换出来的题目数据。
- `app.js`：分类、解释、筛选和本地标记逻辑。
- `styles.css`：页面样式。
- `build_questions.py`：重新从原始附件生成 `questions.js` 的脚本。
- `refined-explanations.js`：逐批精修解析内容。第一批已覆盖深度学习与神经网络、TensorFlow/Keras、目标检测相关高频题。

## AI 深度解析

页面支持点击 `AI 深度解析` 调用 OpenAI 兼容接口，生成当前题目的结构化解析。

默认配置面向百度千帆 CodePlan：

```js
window.AI_PROVIDER = "baidu-codeplan";
window.AI_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
window.AI_MODEL = "qianfan-code-latest";
```

为了避免 API Key 被提交到仓库，推荐两种方式：

1. 第一次点击 `AI 深度解析` 时，在弹窗里粘贴百度 CodePlan API Key。Key 只会保存在当前浏览器本地。
2. 本地复制 `ai-local-config.example.js` 为 `ai-local-config.js`，把 Key 填进去。`ai-local-config.js` 已被 `.gitignore` 忽略，不会提交。

示例：

```js
window.AI_PROVIDER = "baidu-codeplan";
window.AI_BASE_URL = "https://qianfan.baidubce.com/v2/coding";
window.AI_API_KEY = "你的百度 CodePlan Key";
window.AI_MODEL = "qianfan-code-latest";
```

## 部署备注

- GitHub Pages deploy trigger.
