# TOOKYS — Open Social Network Protocol (OSNP)

**Your network. Your content. Your freedom.**

Decentralized social networking · Peer-to-peer delivery · Immediate public feed · Shared media catalogs · Portable identities · Creator monetization · AI-friendly creation

[Official website](https://tookys.com/) · [Original repository](https://github.com/Diego-lincoln/tookys) · [License](LICENSE) · [Report an issue](https://github.com/Diego-lincoln/tookys/issues)

Created by **Diego Lincoln**, with development collaboration from **CELI AI**.

## Why TOOKYS?

TOOKYS is a decentralized social networking project that gives creators the tools to operate independent communities, maintain their own identities and audiences, and distribute content without relying exclusively on a single media platform. OSNP is the project's approach to signed identities, discovery, peer communication and shared media distribution.

TOOKYS combines peer-to-peer communication with an immediately accessible public catalog. It welcomes lawful AI-generated and AI-assisted content; the use of AI alone should not determine a creator's visibility. The goal is organic creator-to-follower delivery without requiring payment to reach existing followers. The official public feed nevertheless uses a transparent selection algorithm and applies safety and eligibility policies. No specific number of views, uninterrupted availability or earnings is guaranteed.

The source is publicly available under the custom [TOOKYS Open Social Network License](LICENSE). Its attribution requirements apply to public deployments and derivatives.

## Network architecture

```text
               Independent creator and follower devices
              +----------------------------------------+
              | Signed identities, events, local media  |
              +-------------------+--------------------+
                                  |
                 WebRTC / encrypted HTTPS relay
                                  |
                      Optional hosted directory
                                  |
     +----------------------------+---------------------------+
     |                            |                           |
 Shared public media         Creator domain             Other configured
   server /pub                  /pub                    catalog servers
     |                            |                           |
     +----------------------------+---------------------------+
                                  |
                  Immediate public discovery feed
```

The two distribution paths complement each other:

- **P2P creator feeds:** available peers can exchange media using WebRTC data channels, with an encrypted HTTPS relay fallback. Media stored on participating follower devices can help make a creator's publications available when the original device is offline, provided the copies have actually been transferred and participating devices are reachable.
- **Immediate public feed:** online media repositories provide a rotating public catalog without waiting for a peer connection. This improves perceived availability and time to first playback. Availability depends on reachable servers, browser behavior, network capacity and media rights.
- **Independent hosting:** compatible nodes can run under different domains. The optional signed-profile federation implementation submits public profile announcements and withdrawals to the official directory. It is not a general-purpose replicated blockchain or a fully trustless federation.

A smartphone can participate as a node while its browser/app is active, authorized and connected; it is not guaranteed to operate as an always-on server. Following a creator does not guarantee that every historical file has been downloaded.

## Published capabilities

The December 2026 repository includes the main web application, PHP/SQLite backend, progressive web app (PWA) components, groups, monetization, token-order modules, and the local metadata screening components.

| Capability | Published components |
| --- | --- |
| Web UI, themes, PWA | `index.html`, `app.js`, `style.css`, `theme.js`, `sw.js`, `manifest.webmanifest` |
| P2P, signed public directory, authenticated relay | `app.js`, `synk-api.php`, `protocol.js`, `tookys-api.php` |
| Public feed and external media catalogs | `pub-feed.php`, `pub-media.php`, `tookys-catalog.php`, `pub-verification.js`, `external-servers/` |
| First public video onboarding | `first-video.js`, `first-video.php`, `first-video-lib.php` |
| Optional public-profile federation | `federation.php`, `federation-inbox.php` |
| Direct messages and community groups | `app.js`, `groups.js`, `groups.css` |
| Reels, profiles and account tools | `reels-flow.js`, `profile-polish.js`, `account-tools.js` |
| Contact and duplicate-registration safeguards | `contact-verification.php`, `registration-guard.php`, `registration-guard.js` |
| Moderation and administration | `admin.php`, `moderation-guard.php`, `moderation-status.php` |
| Local video metadata screening | `safety-metadata.js`, `safety-client.js`, `safety-api.php`, `safety-lib.php` (integration work noted below) |
| Creator monetization (SMIPC) | `monetization.js`, `monetization-api.php`, `monetization-lib.php`, `monetization-admin.php` |
| TOOKYS token order management | `crypto-tookys.js`, `crypto-api.php`, `crypto-lib.php`, `crypto-admin.php` |

The application also exposes creator profiles, follow relationships, public videos and photos, likes, comments, sharing, saved media, localized interfaces, identity export/import and optional creator automation. This table describes source components, not an independent production or security certification.

## Shared servers and immediate feed

The public feed samples up to 30 videos using weighted random selection. Recent uploads are favored; an additional boost is given to eligible first public videos. Previously seen records are deprioritized, but may recur when there are insufficient alternatives. Older videos remain eligible.

The published first-video workflow reserves a creator's first eligible public upload for the recommendation repository, providing a discovery opportunity to new creators without paid promotion. It does not automatically upload all later videos, private media or photographs to that repository. The local upload screening described below is separate from this existing first-public-video delivery path.

### Publish a public media catalog

1. Operate a website on a domain you control and enable HTTPS.
2. Create a `pub/` directory on your website.
3. Place approved, rights-cleared MP4 files in it, using filenames such as `username-video_title.mp4`.
4. Install the standalone [catalog endpoint](external-servers/tookys-catalog.php) in the parent web directory, beside `pub/`. A full TOOKYS installation also provides [its integrated catalog](tookys-catalog.php).
5. Confirm that `https://your-domain.example/tookys-catalog.php` returns public JSON and that authorized media is reachable.
6. Request inclusion through the appropriate TOOKYS discovery/approval process.

The version-2 catalog can provide video identifiers, playback URLs, timestamps, selection flags and available metrics. The published client discovers remote catalogs from configured origins; simply installing a catalog on an arbitrary new domain does not automatically enroll it. Catalog onboarding, approval, removal and interoperability should be documented for operators before promising automatic indexing.

The official public catalog is subject to safety and lawful-content review. Each independent server remains responsible for media rights, uptime, storage, security and takedown handling.

## Identity, encrypted communication and portability

The code implements signed public profile cards and publication records. Cryptographic identifiers and media hashes help associate content with its originating identity and detect tampering. The portable identity export/import model (ID-KEY) is intended to let users retain their identity across compatible installations.

The web application contains WebRTC transport and encrypted relay and direct-message paths using Web Crypto primitives, including ECDH P-256, HKDF and AES-GCM. Group messaging is built on the direct-message transport. Encrypted backup/export functionality is also present.

These implementations are distinct from Bitcoin consensus or a public blockchain. HTTPS protects traffic in transit; it must not be confused with end-to-end encryption. Public profile federation sends signed public profile data, not private keys or raw private contact information. Cryptographic signatures establish control of an identity key, not necessarily the civil identity of a person.

End-to-end confidentiality, authentication, key storage, group membership changes, cross-node portability, metadata exposure and deletion behavior should be independently audited. Distributed copies may be difficult to remove completely. Never publish identity exports, private keys, user records or backups.

## Local video screening and account safety

TOOKYS introduces **on-device textual metadata screening** for video publication on the official website.

- The browser reads bounded portions of supported MP4/MOV, WebM and Ogg containers using local file APIs.
- It checks metadata tags, the filename, the publication title and description for textual indicators of prohibited or concerning material.
- Normal files are not uploaded merely to perform the metadata check. Missing, unreadable or unsupported tags are not, by themselves, a reason for suspension.
- When indicators match, the official client attempts to submit the flagged video and evidence to the authenticated safety endpoint for private quarantine and temporary account suspension.
- The safety library includes private case records, contact references, a video name, a content hash, review reasons, document states and encrypted storage for requested identity documents. The intended workflow is human review, not an automatic finding that an offence occurred.

**Security integration status:** The published `index.html` loads both safety scripts, and `app.js` invokes the client screening hook. However, in the reviewed main-branch source, `synk-api.php` does not yet load/initialize `safety-lib.php`; the published `admin.php` does not expose the intended safety case and identity-document review interface, and the registration guard does not contain the birth-date workflow. Complete and test those connections before describing quarantine, date-of-birth persistence, document requests, age display or administrative review as operational in a clean deployment.

Metadata matching does not analyze the actual visual scenes or audio, may flag legitimate educational or documentary material, and can be bypassed by modified clients. It must not be treated as conclusive evidence or a complete safety system. Quarantined files and identity documents must remain outside the public web root, accessible only to authorized reviewers. Establish access logs, retention/deletion rules, lawful handling and a review procedure.

Support and security-review contact: **atm@tookys.com**.

## Public content policy and PRIVACY

The official public feed is intended to exclude unlawful or harmful content, including child sexual exploitation, explicit sexual material, promotion of suicide or self-harm, illicit drug activity, terrorism, violent threats and incitement to hatred or violence. Good-faith education, reporting, prevention and recovery discussions require contextual review. AI-assisted production is welcome when lawful, consensual and compliant with the same content rules.

The proposed operating policy for **PRIVACY**, the creator paid-content area, permits lawful mild to moderate adult-oriented content by verified adults aged 18 or older, subject to applicable law and payment-provider requirements. Minors must not access this area or make payments through the official service. Exploitation, non-consensual content, content involving minors and unlawful material are prohibited. Where legally required, minor accounts may need validation through a legal guardian.

The repository contains private-content publishing and subscription-related interfaces, but complete server-enforced age assurance and payment restrictions have not been verified. Do not deploy adult-content or payment features without effective age and consent safeguards and legal review.

## Creator monetization — SMIPC

The published SMIPC module implements eligibility checks, signed event synchronization, public monetization badges, private payout information and administrative accounting.

| Item | Current published code / stated policy |
| --- | --- |
| Eligible public videos | At least **25 distinct eligible videos** (`SM_VIDEOS=25`) |
| Accepted followers | At least **150** (`SM_FOLLOWERS=150`) |
| Compliance | Subject to the platform's terms and monetization policy |
| Advertising revenue share | Stated policy: **80%** of eligible advertising revenue for creators |
| Allocation | Stated policy: proportion of verified eligible views |
| Schedule | Stated policy: first day of each month, conditional on reconciliation and available funds |
| Payout accounting | Private PayPal details, credits, reservations and manual payout confirmation/cancellation |

If the intended minimum is 20 videos, the UI, API and eligibility constant must be aligned before announcing that threshold. The current implementation is 25, not 20.

The published code does **not** establish that an automatic advertising-revenue pool, genuine-view verification or monthly payment job is operational. The 80% and monthly schedule are stated policies, not guaranteed payments. The dedicated administration module supports manual financial workflow; actual external transfers and settlement require verification.

The local public feed still contains explicitly identified legacy demonstration engagement. These values must remain clearly distinguished from recorded metrics and must never be counted towards monetization. Recorded playback counts alone are not proof of genuine human views. Fraud, automated views and manipulation must be excluded under documented human-review and dispute procedures.

## TOOKYS token and payment-order modules

The source defines the TOOKYS token mint on Solana:

```text
9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU
```

[View the configured mint on Solscan](https://solscan.io/token/9oL71DzpFso5wGj9jNWb9nYATuUT2PWui17JKz7iSBhU).

The published crypto modules include order records, administrative configuration, Solana transaction checks and manual settlement, plus optional PIX and PayPal payment workflows with administrative reconciliation. Availability depends on deployment configuration, payment-provider approval and applicable rules. An order interface is not evidence of a completed transfer, exchange listing, liquidity or market value.

The configured order price is not an independently verified market price. No appreciation, return or token utility is guaranteed. Token trading history, issuance, circulating supply and actual payment integrations require independent verification. This section describes software functionality and is not an investment solicitation.

## Mobile access

- The web application includes a manifest and service worker for PWA-style access.
- [Android APK](TOOKYS.apk) and [Android source archive](TOOKYS-ANDROID-CODIGO-FONTE.zip) are included.
- The [iOS directory](app_ios/) contains iOS project artifacts, including an unsigned IPA. An unsigned build is not an App Store release or proof of Apple distribution approval.

Verify artifact provenance, signatures, supported devices and reproducible builds before installation or distribution.

## Self-hosting and developer setup

The repository now contains the main application files and the SMIPC UI/backend. It is substantially more complete than the earlier partial snapshot. A clean-install and integration test is still required; do not blindly copy a production database.

```bash
git clone https://github.com/Diego-lincoln/tookys.git
cd tookys
```

Requirements visible in the source:

- PHP 8.1 or newer, PDO SQLite, OpenSSL and Fileinfo; ensure image/file utilities required by enabled modules are available.
- A web server with HTTPS and a modern browser supporting Web Crypto, WebRTC, IndexedDB and service workers.
- A writable, private data directory outside the document root. Configure `SYNK_DATA_DIR` where necessary; never expose its database, vault, setup credentials, document storage or quarantine through public URLs.
- A controlled, writable `pub/` media directory for authorized public uploads, with executable-script uploads prohibited.
- PHP upload and request limits appropriate to the desired media sizes. The first-video workflow may require media-conversion tooling for some formats; local metadata screening itself does not require FFprobe.

Deploy on a staging domain first. Complete initial administrator setup securely, test all role permissions, protect payment configurations, configure allowed remote catalog origins, verify browser cache upgrades and review HTTPS, CORS, upload constraints and backup/restore.

Some features, including official-site safety and payment APIs, are scoped specifically to tookys.com. Independent installations should review host-specific conditions rather than assume identical functionality everywhere.

## Development priorities and responsible disclosure

1. Complete the safety backend/schema, birthdate registration and administrator-review wiring; test clean installations and safe handling of flagged media.
2. Publish a versioned OSNP specification, interoperability tests and documented catalog enrollment/removal.
3. Add repeatable tests for offline media availability, encrypted relay and messaging, identity portability, and cross-node deletion.
4. Introduce production security, access-control, privacy and age-assurance tests, including independent cryptographic review.
5. Separate demonstration engagement from payout-eligible recorded data; reconcile monetization thresholds and document the verified-view and settlement workflow.
6. Isolate deployment-specific public payment configuration, review mobile artifacts, and publish tagged reproducible releases.

Report sensitive vulnerabilities privately to **atm@tookys.com**. Use GitHub issues for non-sensitive reproducible bugs, roadmap proposals and contributions. Never attach user records, tokens, credentials or private identity exports to issues.

## License and attribution

TOOKYS is publicly available under the custom [TOOKYS Open Social Network License (TOSNL)](LICENSE). It permits personal and commercial use, modification, independent hosting and redistribution, subject to its conditions.

A public deployment using TOOKYS must visibly credit Diego Lincoln and display a functional, clickable link to the original repository in the user interface:

> Based on the TOOKYS Open Social Network Protocol, originally created by Diego Lincoln.

**Original source:** https://github.com/Diego-lincoln/tookys

The custom license is not represented as an OSI-approved open-source license. The binding terms are in LICENSE. Third-party components and user-created content may have separate rights.

## Support independent social networking

Voluntary contributions support independent networking, documentation, interoperability and security work. Donations do not buy preferential feed placement.

- USDT (Ethereum ERC-20 or supported BNB-compatible network): `0x0e79B11e461EC4c8DEd3De43f58bb9b74561F185`
- USDT (Solana): `2fDx7JriMnzHP48wGsy6SqwnShgRqbCxpGVk8gk5i2ch`
- Bitcoin (BTC): `1DiegoU6ETJXK9hNWVTeuK4Y8fkksPnEnK`

These wallet addresses are supplied by the project. Confirm the recipient and network before sending; blockchain transfers are generally irreversible.

---

**TOOKYS — Your network. Your content. Your freedom.**

One creator. One independent node. An open world of connected communities.
