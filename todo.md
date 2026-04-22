# Cloudinary Migration Tasks

- [x] Firebase Storage依存箇所を特定し削除
- [x] Cloudinary設定ユーティリティ（lib/cloudinary.ts）を作成
- [x] Unsigned Upload Preset対応のアップロード関数を実装
- [x] useCloudinaryUpload カスタムフックを作成
- [x] firebase.ts からStorage関連のインポート・初期化を削除
- [x] 環境変数の案内（VITE_CLOUDINARY_CLOUD_NAME, VITE_CLOUDINARY_UPLOAD_PRESET）
- [x] 動作確認・チェックポイント保存

# Current Tasks

- [x] オニオンスキニング確認：コード実装済み、HTTPS環境（公開後）で動作
- [ ] アルバム編集ダイアログ（名前・品種・メモの変更）
- [ ] 表紙写真の手動設定（お気に入り写真を表紙に）
- [ ] Albums一覧に編集ボタン追加
- [ ] AlbumDetail ヘッダーにアルバム名表示＋編集機能
- [ ] 動作確認・チェックポイント保存
