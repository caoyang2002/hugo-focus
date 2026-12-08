# 图片

图片默认宽度为正文宽度的一半，点击图片会弹出灯箱放大查看；按 `Esc` 或点击背景关闭。

样式、缩放、对齐等参数写在 Markdown 图片的 **title**（第二对引号）里，alt 只负责无障碍描述：

```md
![图片说明](images/photo.png 'ZOOM="small" STYLE="shadow" ALIGN="center"')
```

## 参数

| 参数 | 取值 | 说明 |
| :--- | :--- | :--- |
| `ZOOM` / `SIZE` / `WIDTH` | `small`(35%) / `medium`(60%) / `large`(80%) / `full`(100%) / `half`(50%) / 数字(百分比) | 图片宽度，默认 `half` |
| `STYLE` / `EFFECT` | `circle` `round` `shadow` `line` `dline` `glazing` `blur` `gray` `rev` `opa` `zoom-shadow` | 可空格或逗号分隔多个样式 |
| `ALIGN` | `left` / `center` / `right` | 对齐方式，默认居中 |
| `CAPTION` | 文字 / `none` | 覆盖或隐藏图注，默认使用 alt |
| `ENLARGE` | `false` | 关闭点击放大 |

> 参数必须写在外层引号内，例如 `'ZOOM="small"'` 或 `"ZOOM=small"`。把 `ZOOM="small"` 裸写在链接后面不是合法 Markdown，不会被解析。

## 基础

```md
![默认半宽居中](images/photo.png)
```

## 缩放

```md
![小图](images/photo.png 'ZOOM="small"')
![大图](images/photo.png 'ZOOM="large"')
![整版](images/photo.png 'ZOOM="full"')
![自定义 70%](images/photo.png 'ZOOM="70"')
```

## 样式

```md
![圆角](images/photo.png 'STYLE="round"')
![阴影圆角](images/photo.png 'STYLE="shadow"')
![圆形](images/photo.png 'STYLE="circle"')
![实线边框](images/photo.png 'STYLE="line"')
![虚线边框](images/photo.png 'STYLE="dline"')
![阴影+缩放](images/photo.png 'STYLE="zoom-shadow"')
![毛玻璃](images/photo.png 'STYLE="glazing"')
![反色](images/photo.png 'STYLE="rev"')
![半透明](images/photo.png 'STYLE="opa"')
![灰度（悬停恢复）](images/photo.png 'STYLE="gray"')
![模糊（悬停恢复）](images/photo.png 'STYLE="blur"')
```

## 对齐与组合

```md
![左对齐小图](images/photo.png 'ZOOM="small" ALIGN="left" STYLE="shadow"')
![右对齐](images/photo.png 'ZOOM="medium" ALIGN="right" STYLE="round"')
```

## 图注

```md
![这行会被图注使用](images/photo.png)
![图注改为自定义](images/photo.png 'CAPTION="这是自定义图注"')
![不要图注](images/photo.png 'CAPTION="none"')
```

## 关闭点击放大

```md
![静态图片](images/photo.png 'ENLARGE="false"')
```
