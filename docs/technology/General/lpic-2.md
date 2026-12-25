---
title: "LPIC-2"
description: "LPIC-2の201・202試験、各60問90分、LPIC-1前提、有効期間5年、出題範囲をLinux Professional Institute公式情報から整理します。"
---

# LPIC-2

## 概要

LPIC-2はLinux Professional Institute（LPI）の国際認定資格です。201・202のうち先に受けた科目の合格から5年以内にもう一科目をそろえ、アクティブなLPIC-1を持っていれば認定されます。まず試験料を二重に払わないために、マイページで合格済み科目とLPIC-1の状態を確かめましょう。

LPIC認定の第2段階にあたり、単一Linuxサーバの基本操作だけではなく、**中小規模の混合ネットワークを管理・運用できる能力**を確認します。

カーネル、ストレージ、ネットワーク、DNS、Web、ファイル共有、メール、セキュリティなど、Linuxサーバ運用を幅広く扱います。

## 認定要件

LPIC-2認定を取得するには、次の両方が必要です。

1. **有効なLPIC-1認定を保有していること**
2. **201試験と202試験の両方に合格すること**

LPIC-1をまだ持っていなくても201・202試験は先に受けられます。ただしアクティブなLPIC-1がなければLPIC-2認定は発行されません。201だけ合格した人は、その合格が有効な5年間に202をそろえる必要があります。まずLPIマイページで201・202の合格日とLPIC-1の状態を確認すると、受験する必要のある科目を判断できます。

## 試験詳細

| 項目 | 201試験 | 202試験 |
| --- | --- | --- |
| 現行試験コード | 201-450 | 202-450 |
| 試験時間 | 90分 | 90分 |
| 問題数 | 60問 | 60問 |
| 形式 | 多肢選択・穴埋め | 多肢選択・穴埋め |
| 日本語 | 対応 | 対応 |
| 会場 | Pearson VUE / OnVUE | Pearson VUE / OnVUE |

2026年12月25日現在、LPIの公式認定案内はバージョン4.5を掲載しています。試験コード201-450と202-450で予約する場合は、それぞれの末尾が450の出題範囲を教材と照合してください。

試験改定の際、LPIの一般方針では新旧版が6か月間併存し、別バージョンの201と202の組合せも認定に使えます。201-450に合格済みなら、版が変わったことだけを理由に201を取り直す必要はありません。一方、その合格の有効期間には注意してください。予約時に利用可能な202のコードを確認し、対応する教材を選びます。OnVUEで受験する場合はLinuxを試験PCに使えないため、WindowsかMacの受験環境を準備するかテストセンターを選びます。

## 201試験の主な範囲

- Capacity Planning
- Linux Kernel
- System Startup
- Filesystem and Devices
- Advanced Storage Device Administration
- Networking Configuration
- System Maintenance

システム起動・カーネル・ストレージ・ネットワークなど、OS基盤側の高度な管理が中心です。

## 202試験の主な範囲

- Domain Name Server
- Web Services
- File Sharing
- Network Client Management
- E-Mail Services
- System Security

DNS、Webサーバ、Samba / NFS、メール、クライアント管理、セキュリティなどネットワークサービス側を扱います。

## 認定の有効期間

LPIC認定は取得から5年でACTIVEからINACTIVEへ変わる制度です。LPIC-2の201・202を両方合格していても、LPIC-1がINACTIVEであれば認定条件を満たしません。LPIC-2の受験日だけでなくLPIC-1の状態を一緒に管理してください。

有効状態を維持する方法として、LPIは次の選択肢を案内しています。

- メンバーシップを利用する
- 上位レベルの認定を取得する
- 現行版の試験を再受験する

LPIC-2を取得すると、下位のLPIC-1もLPIC-2と同じ有効期限へ更新されます。

## 難易度・勉強時間目安

LPIは一律の標準勉強時間を設定していません。例えば1台の仮想マシン内でWebサービス自体は起動しているのに別の端末から接続できないとき、OS・ネットワーク側とサービス設定側のどちらを先に疑うかを説明できるか試してみます。前者の扱いを201、後者を202の範囲と照らし合わせれば、未学習の分野を特定する助けになります。

LPIC-1レベルの操作を前提に、ネットワークサービスや障害対応、セキュリティまで広がるため、Linuxを実際に構築・運用しながら学ぶ方が効率的です。

コマンド暗記だけでなく、DNS・Web・ファイル共有・メールなどを自分で構築し、設定ミスや障害を切り分けられる状態を目標にします。

## 公式情報

- [LPIC-2 公式ページ（LPI）](https://www.lpi.org/ja/our-certifications/lpic-2-overview/)
- [LPIC-2 Exam Objectives](https://www.lpi.org/our-certifications/exam-201-202-objectives/)
- [LPI認定資格の更新](https://www.lpi.org/ja/renewal/)
- [LPI認定ポリシー・科目合格期間](https://www.lpi.org/our-certifications/policies/)
- [LPI試験FAQ・新旧版の互換性とOnVUE環境](https://www.lpi.org/about-lpi/frequently-asked-questions/)

制度確認日: 2026-12-25
