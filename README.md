# tokyo-dome

面積が「東京ドーム何個分」かを計算します。m²・ha・km²・坪に対応しています。

## インストール

```console
$ npm install tokyo-dome
```

## 使い方

### コマンドで使う

```console
$ npx tokyo-dome <area> [unit]
```

- `area`：面積(数値)
- `unit`：単位(文字列)。省略した場合は `m2`

```console
$ npx tokyo-dome 100000
東京ドーム約2.14個分です

$ npx tokyo-dome 1 km2
東京ドーム約21.39個分です
```

### JavaScriptから使う

```js
import { toTokyoDome } from "tokyo-dome";

toTokyoDome(area, unit);
```

```js
toTokyoDome(100000); // => 2.1388...
toTokyoDome(1, "km2"); // => 21.388...
```

## 使える単位

| 指定    | 単位                     |
| ------- | ------------------------ |
| `m2`    | 平方メートル(デフォルト) |
| `ha`    | ヘクタール               |
| `km2`   | 平方キロメートル         |
| `tsubo` | 坪                       |

## エラーになる入力

- 負の数
- 数値でない値(`abc`、`1km2` など)
- 上の表にない単位

## 基準にしている値

- 東京ドームの面積：建築面積 46,755 m²([東京ドームシティ公式サイト](https://www.tokyo-dome.co.jp/dome/about/))
- 1坪：400/121 m²(計量法施行法 第4条)

## ライセンス

ISC
