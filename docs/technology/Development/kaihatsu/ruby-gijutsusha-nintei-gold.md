---
title: "Ruby技術者認定 Gold"
description: "Ruby Gold version 3の出題範囲、Silver合格を含む認定条件と費用を整理。メソッド探索のコード例で受験前の理解度を確認できます。"
official_url: "https://www.ruby.or.jp/ja/certification/examination/"
credential_type: "民間資格"
qualification_status: "active"
verified_at: "2026-12-11"
---

# Ruby技術者認定 Gold

Ruby GoldはRubyの基礎に加え、クラスとモジュールの細かな動作、メタプログラミング、標準添付ライブラリなどの知識を認定する上位区分です。

## 試験詳細と認定条件

| 項目 | 内容 |
| --- | --- |
| 正式名称 | Ruby Association Certified Ruby Programmer Gold version 3 |
| 試験番号 | RY0-201 |
| 対象バージョン | Ruby 3.1.x |
| 試験方式 | テストセンターでのCBT・選択式50問 |
| 試験時間 | 90分 |
| 合格基準 | 75％ |
| 受験言語 | 日本語・英語 |
| 受験料 | 16,500円（税込、通常料金） |
| 認定要件 | Silver・Gold両試験に合格 |

Gold試験だけに合格しても、Silverの合格要件を満たさなければGold認定にはなりません。

| 現在の状態 | Gold認定までの通常受験料（各試験1回で合格） |
| --- | ---: |
| 現行Silver・Goldとも未合格 | 33,000円 |
| 現行Silver合格済み | 16,500円 |

旧バージョンの認定を持つ場合は、現行認定への扱いを主催者に確認してください。割引・再受験費用は上記に含みません。

## Silverから追加で学ぶ範囲

| 分野 | Goldの学習項目の例 |
| --- | --- |
| 文法・実行環境 | パターンマッチ、ラムダ式、ナンバードパラメータ、組み込み変数 |
| オブジェクト指向 | メソッドの可視性、Module#prepend、Refinements |
| メタプログラミング | define_method、instance_variable_get |
| 組み込みライブラリ | Proc、Enumerator、正規表現 |
| 標準添付ライブラリ | date、time、singleton、forwardable |

## コードを読んで理解度を確認する

次はModule#prependとメソッド探索順の独自練習例です。

```ruby
module Prefix
  def label
    "P:" + super
  end
end

class Report
  prepend Prefix

  def label
    "monthly"
  end
end

p Report.new.label
p Report.ancestors.take(2)
```

出力は順に `"P:monthly"` と `[Prefix, Report]` です。Prefixが先に呼び出され、そのsuperがReportのメソッドへ進みます。prependをincludeに置き換えるとReport自身のlabelが優先され、最初の出力は `"monthly"` に変わります。これは公式問題ではなく、言語仕様を確認するための例です。

## 受験するか判断する

Rubyの基礎が不安なら、先に[Silverの試験範囲](./ruby-gijutsusha-nintei-silver.md)を確認してください。GoldはRubyの知識を深める目標になりますが、Rails開発やシステム設計の実績そのものを認定する実技試験ではありません。

公式Gold模擬問題の選択肢をRuby 3.1の実行環境で検証し、探索順、可視性、標準ライブラリなどの弱点を分けて対策します。一律の学習時間は設定しません。

申し込みはプロメトリックで試験番号RY0-201を選択します。

## 公式情報

- [現行試験要項と認定条件](https://www.ruby.or.jp/ja/certification/examination/)
- [プロメトリック：受験料・予約・本人確認](https://www.prometric-jp.com/examinee/test_list/archives/10)
- [公式Gold模擬問題（version 3）](https://github.com/ruby-association/prep-test/blob/version3/gold_ja.md)
- [Ruby 3.1リファレンス](https://docs.ruby-lang.org/ja/3.1.0/doc/index.html)

制度確認日：2026年12月11日。料金と予約条件は申込時に再確認してください。
