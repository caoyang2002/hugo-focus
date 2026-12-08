## 11. Timeline

Use the `timeline` + `timenode` shortcodes instead of raw HTML. Both `meta` and the node body support Markdown, and `meta` may contain links.

```markdown
{{</* timeline */>}}
  {{</* timenode meta="2021.9 ~ 2022.6 [Freshman](#)" */>}}
  Did nothing.
  {{</* /timenode */>}}
  {{</* timenode meta="2022.9 ~ 2023.6 [Sophomore](#)" */>}}
  Still did nothing...
  {{</* /timenode */>}}
{{</* /timeline */>}}
```

Rendered:

{{< timeline >}}
  {{< timenode meta="2021.9 ~ 2022.6 [Freshman](#)" >}}
  Did nothing.
  {{< /timenode >}}
  {{< timenode meta="2022.9 ~ 2023.6 [Sophomore](#)" >}}
  Still did nothing...
  {{< /timenode >}}
{{< /timeline >}}
