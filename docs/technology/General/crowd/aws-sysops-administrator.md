---
title: "AWS SysOps Administrator"
description: "旧SysOps認定を保有していて有効期間中の場合、名称変更だけを理由に新試験を取り直す必要があるとは限りません。AWSの説明では、旧認定を取得した人はCloudOps Engineer認定を改めて取得しなくても旧資格を保持できます。"
exam_method: "CBT／オンライン監督付き"
---

# AWS SysOps Administrator

## 概要

これからAWSの運用資格を受ける人が予約する試験は、旧SysOpsではなくCloudOps Engineer Associate（SOA-C03）です。旧SysOpsの資格を保有している人は、受験する前に認定の期限を確かめてください。名前が変わっただけで新試験を受け直す必要はありません。

## 公式情報

- [公式サイト](https://aws.amazon.com/jp/certification/certified-cloudops-engineer-associate/)
- [SOA-C03試験ガイド](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html)

## 現行試験の予約と時間配分

2026年12月25日現在、試験は日本語を選べます。標準料金は150米ドル、[公式の現地通貨表](https://aws.amazon.com/jp/certification/policies/before-testing/)ではAssociateが20,000円（税が加わる場合あり）です。130分で65問です。採点対象は50問で、残り15問は採点対象外ですが、受験者には区別できません。単純に按分すると1問2分です。解答できない問題も空欄のままだと不正解なので、分からない問題に時間を使い切らず、後で戻る時間を残してください。

合格基準は1000点満点の換算スコアで720です。正答率72％という意味ではありません。公式ガイドの対象はAWS運用経験1年程度の人ですが、AWSの受験前ポリシーでは認定試験に特定の前提資格はありません。IT運用経験がない人にはAWSがCloud Practitionerから学ぶことも勧めています。予約時は日本語、SOA-C03、試験センターまたはオンライン監督付き試験の別と、表示料金を確認します。

## SysOps Administrator試験は受験終了

旧SOA-C02の最終日は2025年9月29日、現行SOA-C03は翌30日から実施されています。古い教材を買ったことのある人は、変更箇所から学び直せます。公式の[旧試験との比較](https://docs.aws.amazon.com/ja_jp/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-comparison.html)では、コストと性能の独立分野が監視・性能分野に統合され、信頼性と継続性、デプロイと自動化の比重はいずれも22％になりました。

例えば、旧教材でEC2のログ監視だけを学習したなら、現行のガイドでECSやEKSのログとメトリクスを扱う範囲を確かめます。CloudFormationの学習済み範囲にAWS CDKによるスタック管理も加えます。S3静的ウェブホスティングの設定は旧版から削除された明示例です。教材の章をそのまま全部やり直すより、比較表で追加・削除・再分類を区別すると時間を配分しやすくなります。これは学習方法の提案で、試験問題の予想ではありません。

## 旧資格を持つ人が確認すること

旧SysOps認定は遡ってCloudOpsに改名されません。取得日から3年間は旧名称で有効です。たとえば2025年9月に旧試験に合格して認定されたなら、名称の変更日に取り直す必要はありません。個別の期限はAWS Certificationアカウントで確認し、その期限までに更新の必要性を判断します。

現行CloudOpsの有効期間も3年です。最新の同試験に合格するか、AWS Certified DevOps Engineer Professionalを取得して再認定する方法があります。旧SysOpsとDevOps Professionalの両方をアクティブに保有する人には、最新のDevOps Professional試験に合格して両方を更新する選択肢もあります。資格名そのものをCloudOpsにしたい場合は、名称変更は現行SOA-C03の合格者に適用されることに注意してください。

制度確認日: 2026-12-25。
