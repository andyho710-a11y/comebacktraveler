# 2027-01-01 凌晨｜聯盟連結緊急整理

目標：先停止錯誤或無法可靠確認的購買入口，保留原有攻略、站內導覽、SEO、追蹤及下一輪重新產生聯盟連結的資料。基準 main: `2250fceb10166af19735fb0e63e52a873fb60a8f`。

## 本輪處理

以正式站 sitemap 42 頁的實際 HTML 和本地 48 頁建置（含未列 sitemap 頁面）比對靜態 affiliate anchors：41 組唯一網址。逐一 HTTP GET 跟隨轉址、檢視回應狀態、最終路徑及標題；沒有操作購物車、下單、執行 GA4 或登入平台。聯盟平台可能把轉址請求記入人工點擊，與真實流量分開看。

| 原連結 | 檢查結果 | 處理 |
|---|---|---|
| https://afflink.one/s/PvT51 | Klook 200 東京到河口湖客運車票與時刻表，非富士山包車含餐 | 保留原分潤網址，改為正確的客運說明 |
| https://linkgo.one/s/Jo3ZM | Klook 200 USJ 快速通關，原按鈕未區分入場門票 | 移除舊外連，改為站內跳往已確認五款票券的快選模組 |
| https://linkgo.one/s/fK2k4 | Klook 200 JR Pass 搜尋，不是單品 | 按鈕改為搜尋 |
| https://linkgo.one/s/I81MD | Klook 200 N 首爾塔門票，未證實包括纜車 | 保留網址並改正說明 |
| https://onelink.one/s/INyuw | Klook 200 釜山城市一日遊與天空膠囊列車體驗，非單純觀光巴士票 | 保留網址並改正說明 |
| https://linkgo.one/s/dWtAb | Klook 200 韓國列車搜尋，不是指定車次 | 按鈕改為搜尋 |
| https://linkgo.one/s/WpaT2 | Klook 200 全球交通首頁，並非台灣高鐵專屬購票頁 | 暫時停用 |
| https://afflink.one/s/LoVuC | KKday 台灣交通分類，403 防機器人，未證實晚鳥高鐵方案 | 兩處購票入口暫時停用 |
| https://linkgo.one/s/eKT34 | 轉到 shrtlink.info 後首次及重試皆遇 503 upstream connection failure | 暫時停用，重新產連結前複查 Trip.com 原商品 |
| https://linkgo.one/s/4xkXO | Trip.com 驗證頁，無法確認實際 eSIM 商品 | 暫時改站內 /esim 選購指南 |

## 其他 31 組連結

**已確認商品頁／搜尋或賣場入口有回應，仍未確認庫存、結帳與分潤入帳：**
- Klook 日本/韓國 eSIM：`onelink.one/s/LeROS`、`linkgo.one/s/qK25E`，200 且標題與目的地吻合。
- 日本快選五品：USJ 入場、Express、迪士尼、SHIBUYA SKY、HARUKA，五條完整核准網址原樣保留，均為 Klook 200 相符商品頁（原連結在 japan-ticket-recommendations.ts）。
- Klook 舊迪士尼 `onelink.one/s/C0O6S`、京都和服 `onelink.one/s/NYWXk`、景福宮韓服 `afflink.one/s/NOtgn`、Amazing Bay `onelink.one/s/eoBIW`，200 且商品標題相符。

**需以台灣一般瀏覽器／手機及平台後台複查，未直接判定失效，本輪保留：**
- JOYTEL 日本 `afflink.one/s/5SmIS`、韓國 `afflink.one/s/qCGku`：轉至相應產品路徑，末站 403 site busy。
- KKday 越南 eSIM `onelink.one/s/nnjWf`、Amazing Bay `onelink.one/s/SON7H`、Vinaphone eSIM 搜尋 `linkgo.one/s/OaQex`：轉至對應商品或搜尋路徑，末站 403 Cloudflare challenge。
- The Mira Central Park `afflink.one/s/8MRqX`：轉至對應 Booking.com 飯店 URL，回應 202，未能確認頁面細節。
- momo `s.momoshop.com.tw/s/HoLv7ksQ`、`6f8WFW16`、`adj8XGZ3`、`llZBggFG`：到 momo AppRedirect 商品 ID，末站 403 Access Denied。
- Shopee `s.shopee.tw/Lm4PqAlxr`、`9V1znny2lb`、`AUuWzXaO2N`：200 App landing shell，未驗證具體商品／庫存；`collshp.com/andyho8431/category/3834915?share_channel_code=6&view=storefront`：200 My Collection 殼頁，清單內容仍請用真實瀏覽器核對。
- Coupang `coupa.ng/cnc3Dz`、`cnc3H4`、`cnKCOY`、`cnc3yV`、`cnc3qG`、`cnKD7Q`（原本均含 abTestInfo）：跳到 app deep link（200 但僅 OK），進一步檢查內含商品 fallback 遇 403 Access Denied。需手機實際操作，不能認定商品下架或重新組裝追蹤網址。

## 重新整理順序

1. 先在聯盟後台查高鐵與越南快速通關／eSIM 的有效活動、正確單品及分潤狀態；新網址需從原平台核發。
2. 用台灣手機/桌機重測 momo、蝦皮、酷澎深連結、JOYTEL、KKday；尤其酷澎 desktop app link 與蝦皮商品是否仍在售。
3. 視商品狀況重新啟用暫停入口或換成相符商品。避免用搜尋引擎或一般商品 URL 冒充聯盟網址。
4. 人工轉址查核可能增加聯盟後台點擊；不以這些測試判斷營收表現。
