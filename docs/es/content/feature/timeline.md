## 11. Línea de tiempo

Usa los shortcodes `timeline` + `timenode` en lugar de HTML en bruto. Tanto `meta` como el cuerpo del nodo admiten Markdown, y `meta` puede contener enlaces.

```markdown
{{</* timeline */>}}
  {{</* timenode meta="2021.9 ~ 2022.6 [Primer año](#)" */>}}
  No hice nada.
  {{</* /timenode */>}}
  {{</* timenode meta="2022.9 ~ 2023.6 [Segundo año](#)" */>}}
  Tampoco hice nada...
  {{</* /timenode */>}}
{{</* /timeline */>}}
```

Representación:

{{< timeline >}}
  {{< timenode meta="2021.9 ~ 2022.6 [Primer año](#)" >}}
  No hice nada.
  {{< /timenode >}}
  {{< timenode meta="2022.9 ~ 2023.6 [Segundo año](#)" >}}
  Tampoco hice nada...
  {{< /timenode >}}
{{< /timeline >}}
