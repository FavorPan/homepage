起因很简单：我在 GitHub 上同时刷到了两个名字很唬人的项目——**obra/superpowers** 和 **garrytan/gstack**。一个叫"超能力"，一个带着 Y Combinator 现任 CEO 的名号。star 数都高得离谱，前者 25 万，后者 12 万。

第一反应是：这俩是不是一回事？都是给编码 agent 用的"方法论框架"？我决定把它们 README 逐段读一遍，看看区别到底在哪。

读完之后我发现，它们解决的是同一个问题，但**起手的姿势完全不同**。这篇文章记录的就是我搞清楚这件事的过程。

## 先说结论（然后我们慢慢拆）

**Superpowers** 是一套自动触发的工作方法论——你什么都不用记，agent 自己会在合适的时机"开启超能力"，逼你先想清楚再写代码。

**gstack** 是一套手动调用的专家团队——23 个 slash command，每个对应一个角色（CEO、设计师、QA、安全官……），你想用谁就喊谁。

一个像"装在你 agent 脑子里的自律系统"，一个像"你随时可以召唤的虚拟团队"。下面是细节。

## Superpowers：让 agent 自己学会"先想后做"

Superpowers 的自我定位是：一套完整的软件开发方法论，由一组可组合的 skills 构成，外加一些初始指令确保你的 agent 真的会用它们。

关键在最后半句——**"确保你的 agent 真的会用它们"**。这是它和 gstack 最大的分野。

它的工作流是这样的（注意，全程你不需要主动喊任何命令）：

- **brainstorming**：agent 一看你要做东西，不急着写代码，先反问你"你到底想干嘛"，把需求从对话里逼出来，分块给你看。
- **using-git-worktrees**：设计通过后，自动开一个隔离的工作区。
- **writing-plans**：把活拆成 2–5 分钟一个的小任务，每个都带精确文件路径、完整代码、验证步骤。
- **subagent-driven-development**：你说"go"，它就派子 agent 一个个任务往下啃，自己检查、自己 review，经常能自己跑两小时不跑偏。
- **test-driven-development**：强制 RED-GREEN-REFACTOR，先写失败的测试，看它失败，再写最少代码让它过。
- **requesting-code-review**：任务之间自动 review，严重问题直接挡住进度。

读到这里我划了重点：**skills trigger automatically, you don't need to do anything special**。它的哲学是——人（尤其是我）太懒、太健忘，与其指望你每次都记得走流程，不如让流程自己启动。

它给计划写的标准是"清楚到一个没品味、没判断力、没项目上下文、还讨厌写测试的初级工程师都能照着做"。这句我笑了，因为太真实了——子 agent 干活时确实就是个"热情但没判断力"的状态。

## gstack：把一整个创业公司塞进 slash 命令

gstack 的开头是 Garry Tan（YC 现总裁）讲了个故事：Karpathy 说自己"从 12 月起基本没手写过一行代码"，Garry Tan 自己也在 60 天里上线了 3 个生产服务、40+ 个功能，还是兼职干的。他的结论是：**一个人配对工具，能比一个传统团队跑得还快**。gstack 就是他的"软件工厂"。

它的定位是：把 Claude Code 变成一支虚拟工程团队——一个会重新审视产品的 CEO、一个锁定架构的工程经理、一个专治 AI slop 的设计师、一个找生产 bug 的 reviewer、一个真开浏览器的 QA、一个跑 OWASP+STRIDE 的安全官，还有一个发 PR 的发布工程师。23 个专家 + 8 个工具，全是 slash 命令，全是 Markdown，全免费，MIT 协议。

注意这里的用词：**"全是 slash 命令"**。这是它和 Superpowers 的核心区别——gstack 是你主动喊的。

它的核心流程是一个 sprint 的顺序：

**Think → Plan → Build → Review → Test → Ship → Reflect**

每个 skill 喂给下一个：`/office-hours` 写的设计文档会被 `/plan-ceo-review` 读，`/plan-eng-review` 写的测试计划会被 `/qa` 接走，`/review` 抓的 bug 会被 `/ship` 验证修复。**"没有任何东西会漏掉，因为每一步都知道前一步发生了什么。"**

我最喜欢它文档里那个"日常简报 app"的对话例子——你说"我要做个每日简报 app"，agent 直接顶回来："你说的不是简报 app，你描述的其实是个私人参谋 AI。"它不接你的需求字面，而是听你的痛点。然后从设计文档一路串到 `/ship` 发 PR，八个命令端到端。

gstack 的一句话总结：**"That is not a copilot. That is a team."**

## 摆在一起看：到底差在哪

读完两个 README，我把区别浓缩成下面这张表（脑内整理用的，不是官方的）：

- **触发方式**：Superpowers 自动触发，装上就不用管；gstack 手动调用 slash 命令。
- **心智模型**：一个是一套自律的方法论，一个是一支可召唤的虚拟团队。
- **核心抓手**：Superpowers 是 TDD + 子 agent 驱动开发；gstack 是 23 个专家角色 + sprint 流程。
- **谁来掌控节奏**：Superpowers 让 agent 自己决定下一步；gstack 让你决定喊哪个专家。
- **作者背景**：Superpowers 是 obra（Jesse Vincent），聚焦 agent 工程实践；gstack 是 Garry Tan，YC CEO，二十年产品老兵。
- **覆盖面**：Superpowers 偏"怎么把代码写对"；gstack 从产品思辨到发版上线全链路。
- **适合谁**：想让 agent 自动走流程、少操心的人选 Superpowers；想精细控制每一步、像带团队一样工作的人选 gstack。

有个细节值得点出来：**两者的边界其实没看上去那么硬**。Superpowers 也有 git worktree、code review 这些步骤；gstack 也有 `/autoplan` 这种接近自动化的命令。但**默认姿态**不同——Superpowers 默认"我替你想流程"，gstack 默认"你来点将"。

还有一个气质上的差异：Superpowers 的语言是工程味的（TDD、YAGNI、DRY、subagent），gstack 的语言是创业味的（office hours、CEO review、ship、canary）。前者像个严谨的架构师，后者像个什么都想自己 ship 的创始人。这跟作者背景完全对得上。

## 我的判断

如果非要我给个建议——

你要是那种"写代码时不想记一堆命令、希望 agent 别乱来"的人，**Superpowers 更对你胃口**。装上，它替你把流程守好。

你要是那种"想对每个环节都有掌控感、像管理一个团队一样调度 AI"的人，**gstack 更合适**。它的 slash 命令给你的是"点将权"。

而我自己的实际感受是：这俩根本不冲突。一个管"流程自动不跑偏"（Superpowers 的自动触发），一个管"特定环节我手动加一道深度审查"（gstack 的专家命令）。真要折腾，理论上是能组合的——但那是另一篇文章的事了。

说到底，这两个项目共同回答了 Karpathy 那句"怎么做到的"：**不是某一个人变强了，而是工具把一个人的产能放大成了一个团队**。至于你选"自动超能力"还是"手动团队"，取决于你想当那个被赋能的懒人，还是那个亲自点将的指挥官。

---

参考来源：

- [obra/superpowers — GitHub](https://github.com/obra/superpowers)
- [garrytan/gstack — GitHub](https://github.com/garrytan/gstack)
- [Karpathy 访谈，Fortune，2026-03](https://fortune.com/2026/03/21/andrej-karpathy-openai-cofounder-ai-agents-coding-state-of-psychosis-openclaw/)
