# TOOKYS — Open Social Network Protocol (OSNP)

**Your network. Your content. Your freedom.**

**Decentralized social networking · P2P delivery · Fast public feed · Shared media servers · Creator monetization · AI-friendly creation**

[Official website](https://tookys.com/) · [Original source repository](https://github.com/Diego-lincoln/tookys) · [License](LICENSE) · [Contribute](https://github.com/Diego-lincoln/tookys/issues)

> **Project notice (December 2026):** This document describes the TOOKYS product model, published source-code components, and operating policies reported by the project. Features operating on tookys.com or other deployed nodes may be newer than the code in this public repository. Claims about end-to-end encryption, universal content replication, uptime, identity verification, token market performance and revenue distribution must be independently tested or audited before being treated as technical guarantees.

## Why TOOKYS?

TOOKYS is a decentralized social networking initiative created by **Diego Lincoln**, with development collaboration from **CELI AI**. It aims to let creators run independent communities, retain control of their audiences, and share content without depending exclusively on a single centralized social media provider.

The **Open Social Network Protocol (OSNP)** is the project's approach to identity, discovery, video distribution and interoperability between participating nodes. Its multi-path design combines direct **WebRTC peer-to-peer connections**, **encrypted HTTPS transport and fallback**, and **shared public-media servers**. This is intended to provide both creator autonomy and an immediate, usable feed for ordinary viewers.

| Capability | TOOKYS approach |
| --- | --- |
| Independent creator networks | Self-hosting, personal domains, independent nodes and optional interconnection. |
| Fast, accessible feed | Public video catalogs hosted on available servers can load without waiting for a live P2P session. |
| P2P distribution | Participating creator/follower devices can exchange media directly and make authorized copies available to other peers. |
| Server federation | Participating hosted `pub` catalogs can contribute approved public videos to discovery. |
| Open and auditable development | Public source code and documented protocol behavior; production deployments still require independent assessment. |
| AI-friendly publishing | Content is not disfavored **solely** because AI was used to create or improve it. |
| Organic reach | A creator-first delivery policy, without pay-to-reach requirements for existing followers; availability and reach cannot be guaranteed for every device and network condition. |
| Creator monetization | Low stated eligibility threshold and an advertising-revenue sharing model. |
| Safety and accountability | Platform policies, content review, anti-fraud enforcement and applicable law still apply. |

TOOKYS rejects the notion that creators should be required to pay for access to their own audiences. Its ambition is to compete with centralized social platforms—including Instagram, Facebook, YouTube, TikTok and Kwai—by offering a transparent, independent alternative that welcomes legitimate AI-assisted work. Predictions about the future of competing platforms are opinions, not established facts.

## How the network works

```text
               +-----------------------------+
               |  TOOKYS.COM DISCOVERY / FEED |
               |  approved public video index |
               +--------------+--------------+
                              |
                   HTTPS catalog discovery
                              |
          +-------------------+-------------------+
          |                   |                   |
    +-----v------+      +-----v------+      +-----v------+
    | Shared pub |      | Creator's  |      | Other pub  |
    | repository |      | domain/pub |      | repository |
    +-----+------+      +-----+------+      +-----+------+
          |                   |                   |
          +-------------------+-------------------+
                              |
                       Immediate feed
                              |
                      +-------v-------+
                      | Viewer device |
                      +-------+-------+
                              |
                  WebRTC P2P / HTTPS fallback
                              |
            +-----------------+-----------------+
            |                                   |
       +----v-----+                        +----v-----+
       | Creator  |<---- authorized -----> | Follower |
       | device   |      media copies     | devices  |
       +----------+                        +----------+
```

**Two complementary distribution paths:**

1. **Fast Feed (public catalog).** The ordinary viewer can receive videos from online shared repositories immediately, without waiting for a creator's smartphone, a peer handshake or the originating independent server to come online. This solves a major usability problem faced by purely live-P2P feeds. Availability is dependent on the health, capacity and reachability of the catalog/media infrastructure.
2. **P2P creator feed.** A creator retains their own feed and identity. When a follower subscribes and participating peers connect, eligible video files can be transferred directly to follower devices using WebRTC data channels, with HTTPS transport when needed. Authorized replicated copies may then help serve media when the original creator is offline. A phone can act as a participating node **while its browser/app, permissions, storage and connectivity allow it**; not every smartphone is continuously available as a server.

Publishing and receiving content does not require uploading **every video** to one mandatory central media store. At the same time, the official fast-feed index and optional shared repositories do perform discovery, moderation and caching functions. TOOKYS does **not** claim that its official public feed is completely free from moderation or indexing rules.

## Shared servers, online catalogs and `pub` directories

TOOKYS describes a server-sharing mechanism through which a creator with an active website on any internet domain may make a public media directory available for discovery.

**Proposed publisher integration:**

1. Operate a publicly reachable website on a domain you control, with HTTPS enabled.
2. Create a directory named `pub` on that website (for example, `https://example.com/pub/`).
3. Upload public video files for which you have publication and distribution rights.
4. Install the **`tookys-catalog.php`** publisher endpoint, using the compatible version supplied or approved by the TOOKYS project.
5. Make the catalog reachable to the TOOKYS indexing system and complete any required registration or review procedure.
6. Subject to technical checks and moderation approval, eligible videos may be included in the tookys.com public discovery catalog.

**Important implementation distinction:** The public repository inspected for this documentation contains `pub-feed.php`, `pub-media.php` and first-video recommendation components, but **does not currently include a public `tookys-catalog.php` file**. Accordingly, the exact remote-catalog schema, server enrollment method, authentication, rate limiting, removal process and cross-server security controls cannot be independently documented from this repository. Do not deploy an untrusted script or assume that simply creating a `pub` folder guarantees indexing.

Participating servers retain responsibility for infrastructure security, file rights, bandwidth, storage, takedown handling and compliance with applicable law. A functioning public HTTPS catalog is a complement to—not a replacement for—P2P delivery.

## Immediate Feed and fair onboarding

The TOOKYS fast-feed model is designed to provide video discovery even when direct P2P sessions are unavailable. Shared media repositories help sustain a public catalog; the official application can retrieve a rotating selection of videos without waiting for each source creator to be online.

The published source includes public-feed sampling logic that selects batches of **up to 30 videos** and a first-video recommendation workflow. The project states that a newly registered creator's **first eligible public video** is copied into a shared `pub` recommendation repository. The intention is to give newcomers a genuine opportunity to be seen alongside established creators, without requiring paid promotion.

Only an eligible **public** first video is considered for this workflow. Private media, photographs and later public videos are not automatically included in that same first-video recommendation process. Eligibility, user deletion and safety rules apply. **Equal eligibility for distribution does not mean identical view counts, guaranteed impressions or identical earnings.**

The feed is designed to avoid arbitrary suppression of lawful AI-generated videos and to favor creator-to-follower discovery rather than undisclosed pay-to-play ranking. A complete technical audit of selection, moderation, caching and delivery behavior remains necessary before asserting the absence of all algorithmic filtering.

## P2P follow relationships, replication and availability

Each participating creator profile represents an identifiable publishing source. A follower relationship is intended to allow discovery and exchange of the creator's authorized video library across connected devices.

- Media can transfer over direct WebRTC data channels between available peers.
- HTTPS can provide a fallback path when a direct P2P connection is not possible.
- A follower may store an authorized copy and, where enabled and permitted, assist later distribution to other participating peers.
- An original upload does not need to remain on a central TOOKYS media server for every subsequent playback.
- Replication depends on actual delivery, consent, application/storage behavior, connectivity and available peers. Following someone alone **does not guarantee** that all historical videos have already transferred or will remain available forever.
- Copyright, privacy preferences, withdrawal/deletion requests, device storage limits and abuse prevention must be respected by all replication paths.

This model seeks to make a creator's audience a resilient distribution network while recognizing that online shared catalogs can provide more predictable first-load performance.

## Identity, portable ID-KEY and security

TOOKYS is developing portable, cryptographically verifiable identities associated with creators and their content. The **ID-KEY** is the project's user-facing identity export/import concept: a user should be able to retain a cryptographic identity while connecting to compatible TOOKYS networks on different domains.

The design employs identity hashes and digitally signed records to establish authenticity, associate publications with their originating identity and help detect tampering. A chain of authenticated records can resemble some **hash-linked** features of blockchains; it must **not** be confused with the Bitcoin blockchain, Bitcoin's consensus algorithm or a fully replicated public ledger without separate proof.

The project intends to secure communications and private data using appropriate encryption. **HTTPS/TLS encryption in transit is not the same as end-to-end encryption**, and signed or hashed data is not automatically confidential. No blanket assertion is made here that all identities or public and private messages are E2EE until the cryptographic design, key handling, endpoints and threat model have been independently verified.

**Identity and accountability:** Published media may be associated with signed creator identifiers, supporting provenance and lawful abuse investigations. Cryptographic provenance alone does not prove the real-world identity of a natural person. Identification and disclosure of personal information must follow lawful process and privacy obligations. Content posted to distributed nodes or copied to follower devices may be difficult to erase completely; users should avoid distributing unlawful material and respect the laws of the jurisdictions concerned.

Identity export files and private keys must never be published, transmitted to untrusted services or committed to GitHub.

## Social experience

The TOOKYS product encompasses:

- Creator profiles, handles, follows and follower management.
- Public video feeds, short-form Reels, photographs, likes, views, comments, sharing and saved content.
- Direct messages between connected users, creators and followers.
- Community groups with participation and administration controls.
- Optional AI agents for follower approval and replies to selected interactions.
- Account/contact verification workflows and moderation controls.
- Language localization, responsive web interface and mobile-access initiatives.
- Export/import functions intended to improve user and content portability.

Message privacy, end-to-end encryption guarantees and group access controls should be assessed against the deployed version; do not assume that all communications are independently audited E2EE.

## PRIVACY — paid creator content (18+)

The project describes a dedicated **PRIVACY** area for creator-controlled, paid content. Its stated policy allows lawful **mild to moderate erotic material** published by verified adults **18 years or older**, subject to local law, platform approval and payment-provider rules.

**Strict eligibility and safety rules:**

- Only adults aged **18+** may publish paid adult-oriented material.
- Minors are **not permitted** to access the PRIVACY area or make payments through tookys.com.
- Content involving minors, exploitation, coercion, non-consensual imagery, trafficking, abuse, or any criminal conduct is prohibited.
- Publishers must obtain required consent, possess distribution rights and comply with relevant age-verification and privacy obligations.
- Payment and gated-access controls must enforce age restrictions; a stated age or simple checkbox alone is not a guarantee of age verification.
- Paid content is not exempt from moderation, takedown requests or applicable law.

The existence and effectiveness of production age-assurance, payment restrictions and content controls have **not been independently verified** in the public source reviewed. Independent operators must implement applicable safeguards before offering adult content or payments.

## Public video safety policy

All videos included in the tookys.com public feed, including videos submitted by independent `pub` servers, are subject to approval and applicable Terms of Use. The public feed excludes:

- Child sexual abuse material and any sexual exploitation of minors.
- Explicit sexual content in the general public feed.
- Content promoting or instructing suicide, self-harm or dangerous acts.
- Content promoting illegal drug distribution or criminal activity.
- Direct incitement to violence, terrorism, threats or hateful violence.
- Other harmful or unlawful content prohibited under applicable law or platform rules.

Good-faith educational, documentary, artistic, journalistic and recovery-oriented discussion should not be conflated with promotion of harmful conduct; context and applicable policy matter. The PRIVACY area has its own 18+ restrictions, and **cannot** host unlawful content.

Independent servers may set additional local rules. Inclusion in the official TOOKYS index is not automatic and may be refused or withdrawn after review.

## Monetization — simplified creator eligibility

TOOKYS describes a low-barrier creator monetization program intended to reward real audiences rather than paid reach.

| Rule | Stated program policy |
| --- | --- |
| Minimum publications | **20 qualifying posts** |
| Minimum followers | **150 followers** |
| Compliance | Creator must comply with the Terms of Use, monetization rules and applicable law. |
| Revenue condition | Advertising revenue must actually be generated and attributable under the program. |
| Creator revenue pool | **80% of eligible tookys.com advertising revenue**, according to the project's stated policy. |
| Distribution basis | Each eligible creator's share of **verified valid views** relative to the qualifying total. |
| Payout schedule | **First day of each month**, subject to accounting, verification and payment-operational constraints. |
| Invalid traffic | Bot views, automation fraud, manipulation and other inauthentic traffic are excluded. |

### Illustrative calculation

If the eligible advertising revenue for a month is **$10,000**, the stated 80% creator pool is **$8,000**. If one eligible creator has **5% of all verified, eligible views**, that creator's illustrative share is **$400**, before any applicable deductions, adjustments, taxes or payment fees. The actual payout depends on the program's accounting rules, settled revenue and valid-traffic verification; this is an example, not a guaranteed income.

### Anti-fraud enforcement

Fake views, bot networks, collusive traffic, fabricated engagement, unauthorized automation and other policy abuses may result in demonetization, account suspension or termination. The project states that serious monetization violations are assessed **by human reviewers rather than solely by AI agents** and may lead to permanent exclusion, including restrictions on related accounts and devices where lawful and proportionate.

The project has proposed identity- and IP-related restrictions for severe violations. Such measures must comply with privacy law, proportionality, evidence standards and applicable review requirements; an unconditional claim of infallible human decisions or denial of legally required appeal rights is not appropriate. Enforcement decisions must be based on documented evidence and published rules.

**Transparency:** Minimum eligibility does not guarantee revenue, payment or a specific number of impressions. The 80% allocation, verified-view formula, monthly settlement and human-review procedures are stated operating policies and are **not independently audited** in this README. The official Terms of Use and Monetization Policy govern the actual program.

## TOOKYS token on Solana

The project identifies **TOOKYS** as its cryptocurrency/token on the **Solana** blockchain, reportedly launched in **2026**.

**Supplied Solana token mint address:**

```text
9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU
```

[Inspect the supplied token address on Solscan](https://solscan.io/token/9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU)

The token mint address is the relevant identifier for a Solana token, rather than an Ethereum-style smart-contract address. Token creation, issuer attribution, trading history, liquidity, supply and 2026 price-performance claims should be verified independently on-chain. **The reported exceptional appreciation in 2026 has not been verified**, and no return, liquidity or future market performance is guaranteed. This section is informational, not an investment solicitation.

The existence of a token does not by itself establish that it is integrated into creator payouts, access permissions or the TOOKYS protocol.

## Architecture and code organization

The repository contains a PHP/web application with components such as:

| Component | Role in the published repository |
| --- | --- |
| `index.html` | Web application shell and user navigation. |
| `protocol.js` | Protocol-facing interface strings and network/identity concepts. |
| `pub-feed.php` | Public recommendation-feed catalog and sample selection. |
| `pub-media.php` | Media access for the public repository. |
| `first-video-lib.php`, `first-video.php`, `first-video.js` | First eligible public video recommendation workflow. |
| `admin.php` | Administrative functions and private database access. |
| `contact-verification.php` | Contact verification functionality. |
| `LICENSE` | Attribution and original-repository link requirements. |

The deployed tookys.com system may also include messaging, groups, PRIVACY, cross-server cataloging, monetization and wallet-related modules not present in this GitHub snapshot. Their deployment status and security must be documented and tested separately.

### Developer setup

```bash
git clone https://github.com/Diego-lincoln/tookys.git
cd tookys
```

This is **not** a one-command production deployment. Review hosting requirements, PHP version/extensions, database configuration, file permissions, TLS certificates and server settings before starting a node. Protect administrative routes, rotate credentials, validate uploads, enforce strict media-content and MIME limits, and keep private keys and databases outside public web access.

A secure public-node deployment should also address: cross-origin restrictions, signed catalog announcements, SSRF prevention, allowed media hosts, rate limiting, moderation reporting, takedown and erasure requests, consent for replication, age assurance and payment compliance, CSRF, security headers, audit logs and abuse-response procedures.

## Roadmap and areas requiring independent validation

The project's direction includes portable identities, authenticated cross-node communication, opt-in discovery, optional replication and creator-controlled publishing. Priority evidence and engineering work include:

1. Publish a versioned OSNP protocol specification and interoperability tests.
2. Publish the official `tookys-catalog.php` integration with a documented schema, submission method and security checklist.
3. Test catalog availability, fallback behavior, offline viewing and media-cache expiry under real-world conditions.
4. Perform an independent cryptographic review of identities, message confidentiality and key export/import.
5. Verify and document actual end-user age assurance and PRIVACY payment controls.
6. Publish monetization accounting, eligible revenue definitions, verified-view methodology and dispute handling.
7. Test lawful takedowns and removal propagation across P2P copies and federated servers.
8. Document token issuance and any actual utility, without unverifiable performance claims.

## Contribution and governance

Creators, developers, researchers, hosting operators and security reviewers are welcome. Open an issue with a reproducible report, propose an enhancement or submit a pull request. Use responsible disclosure for sensitive security vulnerabilities rather than publishing exploit details or private information.

TOOKYS supports freedom of expression, lawful creative work and AI-assisted production, while preserving the right to moderate unlawful or dangerous material in its official index. Independent nodes operate under their own local policies and the relevant laws.

## License and attribution

The repository includes the **TOOKYS Open Social Network License (TOSNL) v1.0**, a **custom source-available license** requiring credit to **Diego Lincoln** and a visible, clickable link to the [original TOOKYS GitHub repository](https://github.com/Diego-lincoln/tookys) on applications and services using the software. It permits use and modification under its conditions. This custom license is **not** an OSI-approved open-source license; refer to [LICENSE](LICENSE) for binding terms. Public source-code availability alone does not erase these obligations.

**Original creator:** Diego Lincoln  
**Development collaboration:** CELI AI  
**Official website:** https://tookys.com/  
**Original repository:** https://github.com/Diego-lincoln/tookys

## Support independent social networking

Help develop an alternative to centralized social platforms, expand independent public-media infrastructure, improve documentation and strengthen privacy and creator control. Donations are voluntary and do not buy preferential feed ranking.

**USDT (Ethereum ERC-20 or supported BNB-compatible network — verify the network before sending):**

```text
0x0e79B11e461EC4c8DEd3De43f58bb9b74561F185
```

**USDT (Solana — confirm supported token/network):**

```text
2fDx7JriMnzHP48wGsy6SqwnShgRqbCxpGVk8gk5i2ch
```

**Bitcoin (BTC):**

```text
1DiegoU6ETJXK9hNWVTeuK4Y8fkksPnEnK
```

**Important:** Wallet addresses above were provided by the project. Verify that each belongs to the intended recipient before sending funds. Blockchain transactions are generally irreversible.

---

**TOOKYS — Your network. Your content. Your freedom.**  
*One creator. One independent node. An open world of connected communities.*
