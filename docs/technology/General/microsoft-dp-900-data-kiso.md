---
title: "Microsoft DP-900（Data基礎）"
description: "DP-900はAzureのデータの基礎を学ぶ試験です。注文データを例に試験範囲を整理し、終了したDP-203、FabricのDP-700、Power BIのPL-300との違いを説明します。"
verified_at: "2026-12-25"
official_url: "https://learn.microsoft.com/ja-jp/credentials/certifications/azure-data-fundamentals/"
---

# Microsoft DP-900（Data基礎）

## 概要

DP-900はクラウドのデータを扱い始める人向けの基礎試験です。たとえばネット通販では、注文を受け付けた瞬間に記録する仕事と、半年分の注文から売れ筋を調べる仕事は別です。前者は個々の取引を正しく処理すること、後者は多くの記録をまとめて傾向を読むことが目的です。この違いを説明し、用途に合うAzureのサービスを見分けたいなら、DP-900が入口になります。

## 学習範囲と試験の位置づけ

注文番号・商品・金額を決まった列で扱う場合と、商品によって属性の異なるカタログを扱う場合を考えてみましょう。データの形と取り出し方が違えば、向く保存方法も変わります。[公式学習ガイド](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-900)の評価領域は4つです。頻度に加え、自分が何を区別できないかを見ると学習順が決められます。

| 分野 | 配点の目安 | 通販の例で見分けたいこと |
| --- | --- | --- |
| データの基本 | 25〜30% | 注文の処理と、注文を集計する分析の違い |
| リレーショナルデータ | 20〜25% | 注文と購入者を関連付け、列の決まったデータから条件検索する方法 |
| 非リレーショナルデータ | 15〜20% | 属性が商品ごとに異なるカタログ、画像ファイル等の扱い |
| 分析 | 25〜30% | 売上傾向をまとめるデータ処理と、Power BIでの表示の違い |

これは実装試験の問題例ではありません。たとえば商品画像をBlob Storageに置くのと、注文金額をSQLで集計するのは目的が違います。用途を言葉で区別できなければ、サービス名だけ覚えるのではなくそのデータの形と出し入れの方法を確認します。

## DP-900の次は、作りたいものから選ぶ

| 目的 | 対応する試験 |
| --- | --- |
| データの種類やAzureでの使いどころを説明したい | DP-900（Azure Data Fundamentals） |
| Fabricでデータを取り込み、変換・監視する基盤を作りたい | [DP-700（Fabric Data Engineer Associate）](https://learn.microsoft.com/ja-jp/credentials/certifications/exams/dp-700/) |
| Power BIでデータをモデル化し、見やすい分析レポートを作りたい | [PL-300（Power BI Data Analyst Associate）](https://learn.microsoft.com/ja-jp/credentials/certifications/data-analyst-associate/) |
| AzureのSQLデータベースを運用し、性能を調べ、バックアップ・障害復旧を整えたい | [DP-300（Azure Database Administrator Associate）](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300) |

以前の教材に載っているAzure Data Engineer Associateの試験DP-203は2025年3月31日に終了しました。[廃止日を明記した公式ガイド](https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/dp-203)で確認できます。DP-700は旧試験の番号だけを変えたものではなく、Microsoft Fabricが対象です。古い教材を買う前に、使う製品と作りたい成果物を上の表で照合してください。

一例として、通販の注文用データベースが遅くなったとき、SQLの実行履歴をQuery Storeで確認して索引などを点検し、障害時に注文データを復旧できる計画を整える仕事はDP-300の領域です。DP-700のように売上履歴の分析用基盤を設計する仕事や、PL-300のように売上を可視化する仕事とは役割が違います。AzureのSQL運用を続けたい人は、DP-203終了後の選択肢をDP-700だけと決めつけず、自分が担う仕事を照合してください。

## 試験詳細

DP-900の解答時間は45分で、日本語で受験できます。合格基準は700換算点で、単純に70%正解することとは異なります。MicrosoftのFundamentals認定には有効期限が設けられていません（[認定の期限ポリシー](https://learn.microsoft.com/en-us/credentials/support/credential-expiration-policy)）。DP-900は学習の入口で、ロールベース認定の必須前提ではありません。基礎の整理が必要なら先に学び、すでに実務で扱っている場合は、目的に合う試験の範囲から確認できます。

Azureをまだ契約していない場合は、まず[Microsoft Learnの基本データ概念](https://learn.microsoft.com/en-us/training/paths/azure-data-fundamentals-explore-core-data-concepts/)を学習できます。実際のAzure環境を使う[DP-900公式演習](https://microsoftlearning.github.io/DP-900T00A-Azure-Data-Fundamentals/)は別で、管理権限のあるサブスクリプションが必要です。例えばSQLの演習では約20分でも実際のデータベースを作成するため、利用料金や終了後に演習用リソースを削除する必要があるかを先に確認してください。既存の業務環境を練習用に削除してはいけません。試験の画面形式を体験するサンドボックスと、Azureの実リソースを作る演習は違います。概念だけを学びたい人はAzure実環境を使わない無料学習教材から始め、実環境で試す必要が生じたら契約・管理権限・利用費用・演習用リソースの片付けを確認する順番にすると、試験対策のためにいきなり課金環境を用意する必要はありません。

## 公式情報

受験料は受験地域で異なります。[Microsoft Learnの認定ページ](https://learn.microsoft.com/ja-jp/credentials/certifications/azure-data-fundamentals/)で、学習ガイド、受験言語と予約先を確認できます。

（制度確認日: 2026-12-25）
