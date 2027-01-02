---
title: "RHCE（Red Hat Certified Engineer in Ansible）"
description: "RHCE in Ansibleの認定条件、EX294単独合格時の資格、Enterprise Linuxとの違いを整理。2026年の認定体系移行後、既存認定者が3年の有効期間と更新試験を判断するためのガイドです。"
credential_type: "民間資格"
exam_method: "実技"
qualification_status: "active"
official_url: "https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-ansible"
---

# RHCE（Red Hat Certified Engineer in Ansible）

## 概要

RHCEを取得したいなら、まず「Linuxの運用をAnsibleで自動化したいのか」「Linuxそのものの障害対応を深めたいのか」を分けて考えましょう。

Red Hatは2026年5月11日に、従来の認定を製品・技術分野ごとに整理した新しい体系を導入しました。同じRHCEでも必要な試験が異なります。このページは、複数システムの運用を自動化する**RHCE in Ansible**の受験と認定更新を扱います。

| 目指す認定 | 共通の基礎認定 | 次に必要な試験 |
| --- | --- | --- |
| RHCE in Ansible | RHCSA（EX200） | EX294（自動化） |
| RHCE in Enterprise Linux | RHCSA（EX200） | EX342（Linuxの診断・障害対応） |

現在RHCSAを持っていれば、目標とする分野に対応する上級試験を選びます。両方の分野を目指す場合も、EX200は両トラックの基礎認定として共通です。

## 試験詳細・認定要件（EX294）

RHCE in Ansibleは、現行のRHCSA認定とEX294合格の両方で成立します。ただし、EX294を先に受けられないという意味ではありません。

| 現在持っている認定 | EX294に合格したとき |
| --- | --- |
| 有効なRHCSAあり | RHCE in Ansibleの要件を満たす |
| RHCSAなし | Red Hat Certified Advanced System Administrator in Ansible（単独認定） |

旧制度ではRHCSAを持たずにEX294へ合格しても認定が得られませんでした。新体系ではEX294単独の認定が用意されているため、受験の結果とRHCEの取得条件を区別してください。

| 項目 | 内容 |
| --- | --- |
| 試験コード | EX294 |
| 方式 | 実技（Performance-based） |
| 主技術 | Red Hat Ansible Automation Platform |
| 課題 | 複数システムの設定・運用をPlaybookで自動化 |
| 外部インターネット | 利用不可 |
| 評価 | 作成したPlaybookを新たに用意したシステムで実行し、指定された状態になるかを確認 |

選択問題ではなく、実際に作業して成果を示す試験です。利用できる環境や対象バージョンは、予約する試験の公式案内で確認してください。

## 学習範囲・実務との関係

EX294の準備は、自動化の対象となるLinuxの基本操作から始めると取り組みやすくなります。

- **RHCSA相当:** システムの運用、ストレージ、ファイルシステム、ユーザー管理、サービス管理。
- **Ansibleの基礎:** Inventory、Module、Variable、Loop、Condition、Playbook、Role、Collection、Template。
- **自動化:** 複数の対象に対して同じ構成を適用し、指定された状態に揃える。再起動後にも必要な状態が維持されることを確認する。

たとえば一台のLinuxサーバーに設定を加えるだけではなく、複数台で同じ条件を満たすための作業を再現できるかが、学習の一つの目安になります。Ansibleの用語を覚えるだけでは実技の準備にならないため、練習環境で結果まで確認してください。

## 認定更新：3年の期限を使って次の試験を選ぶ

Red Hat認定の現行（current）期間は取得から3年間です。2026年の新体系では、保持している認定のうち最高位のレベルによって更新対象が変わります。

| 更新の選択 | 適用される認定 |
| --- | --- |
| 最高位の認定に対応する試験へ再合格 | そのレベル以下の現行認定 |
| 最高位と同じレベルの新しい認定を取得 | そのレベル以下の現行認定 |
| さらに上のレベルの認定を取得 | 下位の現行認定 |
| 元の試験だけに再合格 | その試験に対応する認定 |

たとえばRHCSAとRHCE in Ansibleだけを持つ人は、最高位であるRHCEに対応するEX294の再合格で両認定を更新できます。別分野を伸ばしたいなら同レベル、専門性を積み上げたいなら上位の認定取得も選択肢です。さらに高いレベルの認定をすでに持つ場合、EX294が最高位に当たるとは限りません。

**期限切れの認定は更新として延長できず、改めて取得する必要があります。** 更新を前提に次の試験を申し込む前に、自分の認定一覧で期限とレベルを確認しましょう。

## 旧RHCEを持っている人はどうなるか

2026年の制度移行では、すでに取得している有効な認定が失われるわけではありません。既存認定は新体系の相当する認定へ対応付けられますが、上位の認定へ自動的に昇格する制度ではありません。

Red Hat公式FAQでは、2026年5月11日以降に新しい試験へ合格すると、更新・対応付けの規則が現在有効な認定履歴全体に適用されると案内しています。移行した認定名と期限は公式の認定確認ページで確認できます。

Ansible分野で次の上位認定であるRHCAを目指す場合は、同分野のRHCEと、同じトラックの対象スペシャリスト試験3つが必要です。スペシャリスト試験は先に受けることもできますが、それだけでRHCAになるわけではありません。

## 難易度・勉強時間目安

公表された一律の標準勉強時間は確認できません。RHCSA相当の管理経験がある人と、AnsibleもLinuxも初めてという人では必要な準備が違います。

Red HatはRH124とRH134（またはRH199）相当のLinux管理学習・実務経験、AnsibleのAU294研修を受験準備に案内しています。まずLinuxの基本管理を練習し、自動化の失敗原因を切り分けて結果を確認できるようになってから、公式試験範囲を使って時間内の実行練習へ進む方法が考えられます。

## 公式情報

- [RHCE in Ansibleの取得条件](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-ansible)
- [RHCE in Enterprise Linuxの取得条件](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-enterprise-linux)
- [EX294の試験概要と学習範囲](https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux)
- [認定体系移行・更新FAQ](https://www.redhat.com/en/services/training-and-certification/faq)
- [認定制度ガイド・更新規則](https://docs.redhat.com/en/documentation/red_hat_learning_subscription/1-latest/html/red_hat_certification_program_guide/index)
- [Red Hat認定一覧](https://www.redhat.com/ja/services/certifications)

（確認日: 2027-01-02）
