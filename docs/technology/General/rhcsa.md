---
title: "RHCSA（Red Hat Certified System Administrator）"
description: "RHCSAのEX200実技試験、RHEL 10対応範囲、学習項目、推奨前提をRed Hatの現行公式情報から整理します。"
credential_type: "民間資格"
exam_method: "実技"
qualification_status: "active"
official_url: "https://www.redhat.com/en/services/certification/rhcsa"
---

# RHCSA（Red Hat Certified System Administrator）

## 概要

RHCSAは、Red Hatが認定するRed Hat Enterprise Linux（RHEL）のシステム管理者向け資格です。取得には**RHCSA Exam（EX200）**に合格する必要があります。

特徴は、選択肢から答えを選ぶ知識試験ではなく、実際のシステム上で管理作業を行う**performance-based exam（実技型試験）**であることです。

現在のEX200は**Red Hat Enterprise Linux 10**をベースにしています。

## 試験詳細

| 項目 | 内容 |
| --- | --- |
| 資格区分 | ベンダー認定資格 |
| 実施団体 | Red Hat |
| 試験コード | EX200 |
| 試験方式 | Performance-based（実技） |
| 対象OS | Red Hat Enterprise Linux 10 |
| 合格後 | RHCSA認定 |
| 上位資格との関係 | RHCEへの基礎資格 |

試験では、外部インターネットや手元の資料に頼るのではなく、指定された環境内でシステム管理タスクを完成させる能力が評価されます。

## 学習範囲・試験目標

公式Exam Objectivesでは、主に次の実務タスクが示されています。

### 基本ツール

- シェルで正しいコマンドを実行
- 入出力リダイレクト
- grep・正規表現
- SSHによるリモート操作
- ファイル・ディレクトリ・リンク・権限管理
- システムドキュメントの利用

### システム管理

- RPM / Flatpakによるソフトウェア管理
- シンプルなシェルスクリプト
- 起動・停止・サービス・プロセス管理
- ログ・systemdの操作
- パーティション、LVM、ファイルシステム
- NFS・autofs
- IPv4 / IPv6・名前解決・firewalld
- ユーザー・グループ・権限管理
- SSH鍵認証
- SELinuxの設定

設定は再起動後も維持される必要があり、「コマンドを知っている」だけでなく、動作する状態まで仕上げる力が必要です。

## 受験前提

Red Hatは、次のいずれかを受講または同等レベルの経験を持つことを前提として案内しています。

- Red Hat System Administration I（RH124）+ II（RH134）
- RHCSA Rapid Track（RH199）
- それらに相当するRHELシステム管理の実務経験

講座受講そのものを一律の受験資格として必須化しているわけではありませんが、Exam Objectivesを自力で実行できることが重要です。

## 受験条件と、認定後に選ぶ資格ルート

Red Hatの現行FAQでは、受験者は18歳以上で、本人確認書類が必要です。多くの会場では公的な写真付き身分証明書が求められます。申込み前に地域・会場の条件を確認してください。

申込時は会場やリモート受験の本人確認条件を予約画面で確かめてください。18歳未満の場合は、講座の受講予定と認定試験の受験条件を混同しないようにします。政府発行の写真付きIDを用意できない地域では、Red Hatの現地窓口または認定研修パートナーに有効な本人確認方法を相談できます。

RHCSAは取得後3年間が現行認定期間です。2026年の新体系では、EX200はEnterprise LinuxとAnsible両分野のRHCEへ進む共通の基礎試験になっています。例えば、RHCSAを保有したままRHEL機器の障害診断・トラブルシューティングを深めたい人はEX342、複数機器の設定を自動化したい人はEX294が次の候補です。両方を取得する必要があるとは限りません。たとえば、担当業務が手動設定したサーバーの起動障害を直すことならEnterprise Linuxの経路が近く、同じ設定を複数台へ再現可能に適用する役割ならAnsibleの経路が近くなります。どちらもRHCSAを基礎とするため、先に職場で求められる成果を確認してください。

期限が迫っている場合は、同じ試験の現行版を再受験するか、対応する専門領域の上位認定を取得するかを決めます。資格が期限切れになると単なる更新はできないため、次の実技試験の準備が間に合うかも判断材料になります。進行先の認定要件と自分の期限は公式ポータルで確認し、認定を維持する必要性と受験費用を比較してください。

## 練習では再起動後の状態まで確かめる

練習用RHELでサービスを起動できても、再起動後に動かない場合があります。まず `systemctl status` と対象サービスのログで起動失敗か停止かを確認し、`systemctl is-enabled` で自動起動設定を調べます。サービスが動いていて外部から接続できない場合は、待受ポートやfirewalldの設定を別に確認します。設定を変更したら練習環境で再起動し、同じ確認を繰り返してください。これは練習例で、実際の試験問題を示すものではありません。

## 難易度・勉強時間目安

Red Hatは一律の標準勉強時間を公表していません。Linux経験がほぼない人と、日常的にRHELを運用している人では必要な準備量が大きく異なります。

RHCSAでは実際に設定を完成させる必要があるため、動画や本を見るだけでなく、RHEL環境で手を動かし、Exam Objectivesの各タスクを資料なしで再現できる状態を目標にします。

## 公式情報

- [RHCSA 公式ページ（Red Hat）](https://www.redhat.com/en/services/certification/rhcsa)
- [RHCSA Exam EX200](https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam)
- [Red Hat認定FAQ・現行体系・更新要件](https://www.redhat.com/en/services/training-and-certification/faq)
- [RHCE Enterprise Linux の取得経路](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-enterprise-linux)
- [RHCE Ansible の取得経路](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-ansible)

（確認日: 2026-12-29）
