## 11. 时间线

使用 `timeline` + `timenode` 短代码编写，无需手写原始 HTML。`meta` 与节点主体都支持 Markdown，`meta` 里可写链接。

```markdown
{{</* timeline */>}}
  {{</* timenode meta="2021.9 ~ 2022.6 [大一](#)" */>}}
  什么也没做。
  {{</* /timenode */>}}
  {{</* timenode meta="2022.9 ~ 2023.6 [大二](#)" */>}}
  也是什么都没做。。。
  {{</* /timenode */>}}
{{</* /timeline */>}}
```

最终渲染：

{{< timeline >}}
  {{< timenode meta="2021.9 ~ 2022.6 [大一](#)" >}}
  什么也没做。
  {{< /timenode >}}
  {{< timenode meta="2022.9 ~ 2023.6 [大二](#)" >}}
  也是什么都没做。。。
  {{< /timenode >}}
{{< /timeline >}}
