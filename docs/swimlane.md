# 商品破损退款 · 业务泳道图

用户是电商一线客服。两笔模拟工单采用相同的业务背景，一笔材料齐全并符合演示规则，另一笔缺少商品破损照片。每个角色占一列，箭头说明信息或操作交给了谁。

```mermaid
sequenceDiagram
    participant Buyer as 买家
    participant Ticket as 工单系统
    participant AI as AI 助手
    participant Agent as 一线客服

    Buyer->>Ticket: 提交商品破损退款申请
    Ticket-->>Agent: 显示渠道、会话和工单资料
    opt 客服请求 AI 建议
        Agent->>AI: 请求查看处理建议
        Ticket->>AI: 提供订单、物流和附件
        AI-->>Agent: 返回处理建议与依据
    end

    alt 有签收记录且照片清楚显示商品破损
        Agent->>Ticket: 核对后确认提交退款申请
        Ticket-->>Agent: 显示「退款申请已提交」
    else 有签收记录但买家未上传照片
        Agent->>Ticket: 输入补图请求或采用 AI 草稿后发送
        Ticket->>Buyer: 发送补图请求
        Ticket-->>Agent: 显示「待买家补图」
        Buyer->>Ticket: 上传商品破损照片
        Ticket-->>Agent: 显示买家补传照片，原工单回到「待客服复核」
        opt 客服请求最新 AI 建议
            Agent->>AI: 请求复核更新后的证据
            Ticket->>AI: 提供更新后的附件
            AI-->>Agent: 返回新的处理建议
        end
    end
```

## 两笔模拟工单的验收点

| 工单 | 客服看到什么 | 客服能完成什么 |
| --- | --- | --- |
| 已上传清晰破损照片 | 建议提交退款，可查看商品照片、签收记录和命中的演示规则。 | 确认提交，看到系统记录的结果。 |
| 未上传破损照片 | 建议补图，可查看缺失项和一条可编辑的消息草稿。 | 确认发送后进入待补图。买家补图后，能在同一工单继续复核。 |

当前草稿将买家补图后的返回点设为「待客服复核」，客服按更新后的建议继续处理。退款分支的结束反馈是「退款申请已提交」。

输入条件和其他证据异常的处理见[审查规则表与 Prompt 规格](review-playbook.md)。
