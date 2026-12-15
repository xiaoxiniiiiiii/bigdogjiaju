# 美国市场定价记录

销售市场：美国；币种：USD。核价日期：2026-12-15。

原项目 63 件商品的价格来自固定数组加分类偏移，缺少商品依据，已移除。
此前修正三件明显偏高的商品，采用有来源的同类美国零售参考价。
原有三件已恢复价格展示和购买操作，其余 60 件保持待核价。先新增 30 件家居商品，再新增 10 件家具，当前总计 103 件，其中 43 件可售。

| 商品 | 原截图价格 | 调整后售价 | 美国市场参考来源 |
| --- | --- | --- | --- |
| Home Slippers | $70 | $14.99 / 双 | [Walmart AVRNLIQ 米色灯芯绒露趾拖鞋](https://www.walmart.com/ip/20553965933) |
| Tissue Box | $35 | $12.99 / 件 | [Walmart XINJIADZ 米色纸巾收纳盒](https://www.walmart.com/ip/17957417716) |
| Bath Towel | $54 | $7.99 / 条 | [IKEA VÅGSJÖN 纯棉浴巾，28 × 55 英寸](https://www.ikea.com/us/en/p/vagsjoen-bath-towel-dark-gray-30353608/) |

这些是同类参考定价，不是同款商品的精确市场价或供应商报价。
拖鞋仅外观和用途相近；纸巾盒参考款含收纳隔间；浴巾参考款的规格并非本店已确认规格。
本店品牌、型号、材质、尺寸和包装数量仍需提供后再核实。
参考零售价可能变化；不能据此宣称有货、可供货或包含税费及运费。

## 数据维护

`src/data/pricing.json` 以商品 ID 记录价格，不按分类或排序自动生成。

- `pending`：`priceCents: null`，页面显示 Price pending，暂停购买。
- `market-reference`：有公开的同类美国零售价来源及 `pricingBasis` 说明，可展示售价并购买，不标记为同款核实。
- `verified`：已核实精确同款，必须填写 `specification`，包括品牌、型号、材质、尺寸和包装数量。

可售商品必须填写整数美分 `priceCents`、核价日期 `reviewedOn`（YYYY-MM-DD），以及 `source`：
`retailer`、`product`、`url`、`currency: USD`、`priceCents`、`match`。
`match` 在参考定价中为 `similar-category-only`，精确同款为 `exact-product`。
精确同款来源金额必须与售价一致；同类参考定价可以低于来源金额，但不得高于来源金额。更新价格时同步更新证据，不允许只改数字。
代码校验记录完整性，商品真实性及匹配程度仍需人工根据商品资料确认。
购物袋和结算统一使用整数美分计算，待核价商品不能被当作零元成交。

## 检查和 Git 上传

运行 `npm run check` 检查商品记录、来源和金额计算；`npm run build` 先执行检查再构建。
上传源代码、定价记录及本文件；现有 `.gitignore` 已排除依赖、构建结果、环境变量和日志。
不要上传供应商私密资料；定价记录会打包到公开前端，只保存公开证据。

## 新增 30 件商品

四类分布：家具 4 件、软装 10 件、日用品 8 件、装饰及灯饰 8 件。
图片由内置 image_gen 逐张生成，属于商品示意图，不是品牌实物照片。新图片保存为 `public/products/new/*.webp`，30 张独立文件。
商品定义见 `src/data/new-products.json`，逐商品参考依据见 `src/data/new-pricing.json`，提示词见 `docs/product-image-prompts.json`。
尺寸、材质是本次选品和图片生成规格，尚非供应商确认的实物规格；正式供货前需按实物核实。
含枕芯的抱枕按参考两件装 $15.88 折算 $7.94/个；树脂拱形摆件按 $9.99 定价，低于参考大理石同形摆件 $16.97。
颜色、图案或材质不同的对比已按同类记录，未冒充同款。所有参考报价核查日期为 2026-12-15，不含税费及运费。

| 商品 | 卡片规格 | 售价 USD | 参考零售商品 | 来源 |
| --- | --- | ---: | --- | --- |
| Pine Side Table | Pine · 40 × 40 × 45 cm · 1 table | $19.99 | HÄGERNÄS pine stool / side table | [IKEA US](https://www.ikea.com/us/en/p/haegernaes-stool-antique-stain-pine-40606629/) |
| Black Folding Chair | Steel & plastic · 1 chair | $14.99 | GUNDE folding chair, regular non-member price | [IKEA US](https://www.ikea.com/us/en/p/gunde-folding-chair-black-00217797/) |
| White Coffee Table | Engineered wood · 90 × 55 cm · 1 table | $29.99 | LACK coffee table, 90 × 55 cm | [IKEA US](https://www.ikea.com/us/en/cat/coffee-tables-10716/) |
| White Metal Shelf | Steel · 60 × 25 × 116 cm · 1 shelf unit | $24.99 | BAGGEBO metal shelf, 60 × 25 × 116 cm | [IKEA US](https://www.ikea.com/us/en/cat/shelf-units-11465/?msockid=03a8881e803065533e769e83816c64b6) |
| Sand Cotton Curtains | Cotton · 145 × 250 cm each · 2 panels | $44.99 | RITVA cotton curtain pair, 145 × 250 cm | [IKEA US](https://www.ikea.com/us/en/p/ritva-curtains-with-tie-backs-1-pair-white-with-heading-tape-40111992/) |
| White Sheer Curtains | Polyester voile · 280 × 250 cm each · 2 panels | $4.99 | LILL polyester sheer curtain pair, 280 × 250 cm | [IKEA US](https://www.ikea.com/us/en/p/lill-sheer-curtains-1-pair-white-with-rod-pocket-90111980/) |
| Natural Flatweave Rug | Cotton · 155 × 220 cm · 1 rug | $29.99 | TIPHEDE flatwoven cotton rug, 155 × 220 cm | [IKEA US](https://www.ikea.com/us/en/p/tiphede-rug-flatwoven-black-natural-20470047/) |
| Gray Low-Pile Rug | Synthetic fiber · 80 × 150 cm · 1 rug | $49.99 | STOENSE synthetic low-pile rug, 80 × 150 cm | [IKEA US](https://www.ikea.com/us/en/p/stoense-rug-low-pile-medium-gray-50426835/) |
| Sage Throw Pillow | Polyester · 45 × 45 cm · insert included | $7.94 | Mainstays 18-inch chenille filled pillows, $15.88 / 2 = $7.94 each | [Walmart US](https://www.walmart.com/browse/home/pillow-sets/mainstays/4044_133012_5991909_5697483/YnJhbmQ6TWFpbnN0YXlz) |
| Oat Throw Pillow | Polyester · 45 × 45 cm · insert included | $7.94 | Mainstays 18-inch chenille filled pillows, $15.88 / 2 = $7.94 each | [Walmart US](https://www.walmart.com/browse/home/pillow-sets/mainstays/4044_133012_5991909_5697483/YnJhbmQ6TWFpbnN0YXlz) |
| Botanical Framed Print | Paper & MDF frame · 30 × 40 cm · 1 print | $20.00 | Threshold botanical sketch framed wall art, 11 × 14 inches | [Target US](https://www.target.com/s/botanical%2Bprints%2Bframed?Nao=0&category=4ydi5&limit=24&moveTo=product-list-grid&sortBy=relevance) |
| Abstract Framed Print | Paper & MDF frame · 30 × 40 cm · 1 print | $20.00 | Threshold framed paper art, comparable small framed print | [Target US](https://www.target.com/s/framed%2Bdecor) |
| Mini Faux Succulent | Artificial plant · 9 cm pot · pot included | $6.99 | FEJKA artificial grass plant, 9 cm pot; comparable small artificial plant | [IKEA US](https://www.ikea.com/us/en/cat/fejka-series-700612/) |
| Mini Faux Fern | Artificial plant · 9 cm pot · pot included | $12.99 | FEJKA artificial fern, 9 cm pot | [IKEA US](https://www.ikea.com/us/en/p/fejka-artificial-potted-plant-indoor-outdoor-fern-40615252/) |
| White Four-Piece Sheet Set | Microfiber · queen · flat + fitted + 2 pillowcases | $15.97 | Mainstays Basic Value microfiber queen sheet set, four pieces | [Walmart US](https://www.walmart.com/browse/home/queen-sheets/mainstays/4044_539103_5055527_7356834/YnJhbmQ6TWFpbnN0YXlz) |
| Sage Four-Piece Sheet Set | Microfiber · queen · flat + fitted + 2 pillowcases | $15.97 | Mainstays Basic Value microfiber queen sheet set, four pieces | [Walmart US](https://www.walmart.com/browse/home/queen-sheets/mainstays/4044_539103_5055527_7356834/YnJhbmQ6TWFpbnN0YXlz) |
| Sand Cotton Bath Towel | Cotton · 70 × 140 cm · 1 towel | $7.99 | VÅGSJÖN cotton bath towel, 70 × 140 cm | [IKEA US](https://www.ikea.com/us/en/p/vagsjoen-bath-towel-dark-gray-30353608/) |
| Sage Cotton Bath Towel | Cotton · 70 × 140 cm · 1 towel | $7.99 | VÅGSJÖN cotton bath towel, 70 × 140 cm | [IKEA US](https://www.ikea.com/us/en/p/vagsjoen-bath-towel-dark-gray-30353608/) |
| Clear Storage Box | Polypropylene · 11 L · lid included | $4.99 | SAMLA clear storage box with lid, 11 L | [IKEA US](https://www.ikea.com/us/en/cat/samla-series-12553/) |
| Oat Fabric Storage Cube | Polyester · 33 × 38 × 33 cm · 1 open cube | $4.99 | DRÖNA open fabric box, 33 × 38 × 33 cm | [IKEA US](https://www.ikea.com/us/en/p/droena-box-black-60508430/) |
| Sage Microfiber Bath Mat | Microfiber · 50 × 80 cm · 1 mat | $9.99 | TOFTBO polyester bath mat, 50 × 80 cm | [IKEA US](https://www.ikea.com/us/en/p/toftbo-bath-mat-beige-60610263/) |
| Ivory Microfiber Bath Mat | Microfiber · 50 × 80 cm · 1 mat | $9.99 | TOFTBO polyester bath mat, 50 × 80 cm | [IKEA US](https://www.ikea.com/us/en/p/toftbo-bath-mat-beige-60610263/) |
| Clear Glass Bud Vase | Glass · 17 cm tall · 1 vase | $4.99 | PÅDRAG clear glass vase, 17 cm | [IKEA US](https://www.ikea.com/us/en/cat/vases-10776/) |
| Cream Ceramic Vase | Glazed ceramic · 20 cm tall · 1 vase | $10.00 | Threshold Modern Textured ceramic bud vase, 14.3 cm; comparable small ceramic vase | [Target US](https://www.target.com/p/-/A-94686812) |
| Clay Knot Ornament | Resin · 12 cm · 1 ornament | $15.00 | Threshold knot decorative object | [Target US](https://www.target.com/c/sculptures-figurines-decorative-objects-home-decor/decorative-objects/-/N-5xtttZal25lfmmuku) |
| Ivory Arch Ornament | Resin · 15 cm tall · 1 ornament | $9.99 | Storied Home marble arch tabletop decoration; premium-material comparison ceiling | [Target US](https://www.target.com/s/arch%2Bdecor) |
| Amber Reed Diffuser | Amber scent · 100 mL · bottle + 6 reeds | $10.00 | Threshold 100 mL reed diffuser | [Target US](https://www.target.com/s/reed%20diffusers) |
| Fresh Linen Reed Diffuser | Fresh linen scent · 100 mL · bottle + 6 reeds | $10.00 | Threshold 100 mL reed diffuser | [Target US](https://www.target.com/s/reed%20diffusers) |
| White Bedside Lamp | Fabric shade & plastic base · 29 cm · bulb excluded | $10.00 | Room Essentials mini white bedside lamp, bulb excluded | [Target US](https://www.target.com/p/-/A-94714408) |
| Black Adjustable Desk Lamp | Steel · 35 cm tall · bulb excluded | $8.00 | Room Essentials black task table lamp | [Target US](https://www.target.com/s/desk%2Blamp%2Broom%2Bessentials) |

## 再新增 10 件家具

沙发、床、衣柜、餐桌、茶几各 2 件。全部采用内置 image_gen 单独生成的商品示意图，保存为 `public/products/furniture-additions/*.webp`。
提示词记录在 `docs/furniture-image-prompts.json`；商品和逐件核价记录在 `src/data/furniture-products.json`、`src/data/furniture-pricing.json`。
以美国同类商品公开零售价为参考，不冒充 IKEA 品牌商品或精确同款，颜色及设计可能不同。参考日期 2026-12-15，价格不含税费和运费。
床架含排骨架、不含床垫、床品及枕头；餐桌仅含桌子、不含椅子；沙发价格包含面料。尺寸和材质是图片生成及选品规格，供货前需按实际商品核实。

| 商品 | 规格和所含部件 | 售价 USD | 参考零售商品 | 来源 |
| --- | --- | ---: | --- | --- |
| Compact Gray Loveseat | Polyester fabric · W121 × D78 × H68 cm · 2 seats | $149.00 | GLOSTAD 较大款沙发 $199 作为价格上限，121 cm 小双人款按体量调低 | [IKEA US](https://www.ikea.com/us/en/p/glostad-sofa-knisa-dark-gray-40595942/) |
| Sand Two-Seat Sofa | Polyester fabric · W180 × D88 × H66 cm · 2 seats | $349.00 | KLIPPAN loveseat, Vissle gray, frame and cover included | [IKEA US](https://www.ikea.com/us/en/p/klippan-loveseat-vissle-gray-s09010617/) |
| White Twin Bed Frame | Steel · Twin 97 × 191 cm · slats included · no mattress | $99.00 | VEVELSTAD white Twin steel bed frame, slatted base included | [IKEA US](https://www.ikea.com/us/en/cat/twin-beds-16285/) |
| Pine Queen Bed Frame | Pine · Queen 152 × 203 cm · slats included · no mattress | $199.00 | TARVA pine/Luröy Queen bed frame, slatted base included | [IKEA US](https://www.ikea.com/us/en/cat/bed-frames-16284/?msockid=187f5946568b6ec71fff4fa657176fa0) |
| White Two-Door Wardrobe | Engineered wood · W79 × D55 × H176 cm · 2 doors | $149.99 | KLEPPSTAD white two-door wardrobe, 79 × 55 × 176 cm | [IKEA US](https://www.ikea.com/us/en/p/kleppstad-wardrobe-with-2-doors-white-90586803/) |
| White Three-Door Wardrobe | Engineered wood · W117 × D55 × H176 cm · 3 doors | $199.99 | KLEPPSTAD white three-door wardrobe, 117 × 55 × 176 cm | [IKEA US](https://www.ikea.com/us/en/p/kleppstad-wardrobe-with-3-doors-white-20441757/) |
| Compact Black Dining Table | Steel & engineered wood · 110 × 67 cm · table only | $69.99 | SANDSBERG black dining table, 110 × 67 cm, chairs excluded | [IKEA US](https://www.ikea.com/us/en/rooms/dining/?msockid=393e739e794d61580ff2654a781f601f) |
| White Round Dining Table | Steel & engineered wood · Ø107 × H75 cm · table only | $109.99 | VIHALS white round dining table, 42 1/8 inches / 107 cm, chairs excluded | [IKEA US](https://www.ikea.com/us/en/cat/vihals-dining-room-series-700641/) |
| Brown Shelf Coffee Table | Engineered wood · 118 × 78 × 45 cm · 1 table | $49.99 | LACK black-brown coffee table, 118 × 78 cm | [IKEA US](https://www.ikea.com/us/en/p/lack-coffee-table-black-brown-00104291/) |
| Round Glass Coffee Table | Glass & steel · Ø75 × H45 cm · 1 table | $99.99 | VITTSJÖ black-brown glass coffee table, diameter75 cm | [IKEA US](https://www.ikea.com/us/en/p/vittsjoe-coffee-table-black-brown-glass-80213309/) |
