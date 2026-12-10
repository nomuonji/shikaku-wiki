---
title: "Ruby技術者認定 Silver"
description: "Ruby Silver version 3の試験範囲、受験料16,500円、Ruby 3.1.x対応、Goldとの違いを公式情報とコード例で整理します。"
official_url: "https://www.ruby.or.jp/ja/certification/examination/"
credential_type: "民間資格"
qualification_status: "active"
verified_at: "2026-12-11"
---

# Ruby技術者認定 Silver

Ruby SilverはRubyの文法、組み込みクラス、オブジェクト指向の基本的な知識を認定する試験です。RailsでWebアプリを完成させる実技試験ではありません。

## 試験詳細

| 項目 | 内容 |
| --- | --- |
| 正式名称 | Ruby Association Certified Ruby Programmer Silver version 3 |
| 試験番号 | RY0-101 |
| 対象バージョン | Ruby 3.1.x |
| 試験方式 | テストセンターでのCBT・選択式50問 |
| 試験時間 | 90分 |
| 合格基準 | 75％ |
| 受験言語 | 日本語・英語 |
| 受験料 | 16,500円（税込、通常料金） |

現行のversion 3は2022年10月3日に配信開始されました。旧version 2.1とは認定名称も異なるため、教材を選ぶ際は対象バージョンを確認してください。

## 受験前に確認したい知識

| 分野 | 学習時に確認すること |
| --- | --- |
| 文法 | スコープ、条件分岐、例外処理、ブロック、キーワード引数 |
| 組み込みクラス | String、Array、Hash、Enumerableなどのメソッドの戻り値 |
| オブジェクト指向 | 継承、メソッド呼び出し、モジュールによる機能の追加 |

次の独自練習例では、配列の変換と絞り込みの違いを確認できます。

```ruby
numbers = [2, 3, 5]
p numbers.map { |n| n * 2 }
p numbers.select { |n| n.odd? }
p numbers
```

出力は順に `[4, 6, 10]`、`[3, 5]`、`[2, 3, 5]` です。元の配列が変わらない理由も説明できるようにし、破壊的メソッドとの違いを実行して確かめましょう。これは公式問題の転載ではありません。

## SilverとGoldの選び方

Rubyの基本動作を整理するならSilver、メソッド探索やメタプログラミングまで深めるなら[Gold](./ruby-gijutsusha-nintei-gold.md)が候補です。Rails開発が目的ならRubyの基礎とは別にRails固有の実装練習も必要です。

Goldの認定にはSilverとGoldの両試験の合格が必要です。通常料金で各試験に1回ずつ合格する場合、受験料は合計33,000円です。Silver取得後にGoldの必要性を判断できます。

## 勉強法と申し込み

Ruby 3.1版リファレンスと公式Silver模擬問題を使い、各選択肢が正しいかどうかを小さなコードで検証します。90分で50問なので、均等に配分すると1問108秒です。見直し時間を残せるよう練習してください。一律の必要勉強時間や合格率は掲載しません。

申し込みはプロメトリックで試験番号RY0-101を選択し、会場、日程、本人確認書類を確認します。

## 公式情報

- [現行試験要項](https://www.ruby.or.jp/ja/certification/examination/)
- [プロメトリック：受験料・予約・本人確認](https://www.prometric-jp.com/examinee/test_list/archives/10)
- [公式Silver模擬問題（version 3）](https://github.com/ruby-association/prep-test/blob/version3/silver_ja.md)
- [Ruby 3.1リファレンス](https://docs.ruby-lang.org/ja/3.1.0/doc/index.html)
- [version 3への改訂案内](https://www.ruby.or.jp/ja/news/20220712)

制度確認日：2026年12月11日。学生割引や予約条件は申込時に再確認してください。
