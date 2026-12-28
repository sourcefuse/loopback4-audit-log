## Release [v11.1.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v11.0.0..v11.1.0) December 28, 2026
Welcome to the December 28, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [feat(deps): accept loopback 8 and @sourceloop/core 22 ](https://github.com/sourcefuse/loopback4-audit-log/commit/9bca334d9f6b63369bf4a9d91c7285b14ded3b15) was commited on December 28, 2026 by [Shubham Goel](mailto:77316187+shubhamgoel1997@users.noreply.github.com)
    
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v11.0.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v10.0.2..v11.0.0) December 14, 2026
Welcome to the December 14, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/179) :- [chore(deps)!: compile with typescript 7 and support node 26 ](https://github.com/sourcefuse/loopback4-audit-log/commit/c18e551164d2046f542f6a1d32c57b5c4bf12557) was commited on December 2, 2026 by [Piyush Singh Gaur](mailto:piyush.singh@sourcefuse.com)
    
      - * chore(deps): compile with typescript 7 and support node 26
      
      - - Move dev tooling to @loopback/build 13, @loopback/eslint-config 17 and
      
      -  @loopback/testlab 9
      
      - - Pin @types/node to 22 and typescript-eslint to ~8.72.2 (8.73+ peers on
      
      -  the @typescript/native 7.1 dev builds and breaks npm ls)
      
      - - Compile with @typescript/native (npm:typescript@~7.0.2) for lb-tsc; alias
      
      -  typescript to npm:@typescript/typescript6@~6.0.2 for eslint
      
      - - Ignore src/release_notes/**/*.js in .eslintrc.js
      
      - - Set engines to &#34;22 || 24 || 26&#34; and add Node 26 to the CI matrix
      
      -  ([22, 24, 26])
      
      - - Runtime @loopback/* packages stay on LoopBack 7 (core 7, boot 8,
      
      -  repository 8, rest 15), so LoopBack 7 consumers keep installing cleanly
      
      - GH-179
      
      - BREAKING CHANGE: Yes
      
      - * fix(deps): bump cross-spawn to 7.1.2 for cve-2026-137199
      
      - - Trivy flagged cross-spawn 7.0.6 as CRITICAL (CVE-2026-137199, command
      
      -  injection on Windows when spawning batch files); fixed in 7.1.0
      
      - - Lockfile-only update; every parent (@loopback/build, nyc, execa via
      
      -  @commitlint/cli) asks for ^7, so no package.json change
      
      - GH-179
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/Refs 177) :- [fix(deps): clear 37 trivy findings in the lockfile ](https://github.com/sourcefuse/loopback4-audit-log/commit/af1c9c3c7d1e57302fa78f55897dd15e76347ea6) was commited on November 20, 2026 by [Piyush Singh Gaur](mailto:piyush.singh@sourcefuse.com)
    
      - * fix(deps): clear 37 trivy findings in the lockfile
      
      - - Update in-range transitive deps with npm@10 update --package-lock-only:
      
      -  fast-uri 3.1.9, handlebars 4.7.10, proxy-addr 2.0.8, js-yaml 4.3.2
      
      -  (3.15.2 for the 3.x copy), msgpack5 6.1.0, undici 6.29.1, body-parser
      
      -  1.20.9 (2.4.0 for the 2.x copy), moment 2.31.0, brace-expansion 1.1.22,
      
      -  2.1.8 and 5.0.13.
      
      - - Add selector overrides in package.json for the fixes that an in-range
      
      -  update cannot reach:
      
      -  - qs@&gt;=6.15 &lt;6.16 to ^6.16.1
      
      -  - minimatch@&gt;=10 to ^11.0.1 (major 10 to 11)
      
      -  - glob@&gt;=13 to ^14.0.2 (major 13 to 14)
      
      -  - uuid@&gt;=8 &lt;9 to ^11.1.1 (major 8 to 11)
      
      - - Selectors leave other majors alone: minimatch 3.x, 5.x and 9.x users,
      
      -  glob 7.x, 10.x and 11.x copies (commitizen), uuid 9.x, 13.x and 14.x.
      
      - - glob 14 adds @isaacs/nonrecursive-glob-match, path-scurry 3.0.0 and a
      
      -  nested lru-cache 11.5.3 to the lock.
      
      - - Existing overrides (axios, git-release-notes, undici) are unchanged.
      
      - - Verified: npm test passes (47 tests, same names as master) and trivy
      
      -  reports no MEDIUM, HIGH or CRITICAL findings on package-lock.json.
      
      - Refs GH-177
      
      - * fix(deps): widen the glob override to cover glob 11
      
      - - The minimatch@&gt;=10 selector also reached the glob 11.1.0 copy under
      
      -  @sourceloop/core. glob 11 with minimatch 11 matches no files, so
      
      -  CoreModelBooter&#39;s glob.sync found no component files.
      
      - - Widen the selector from glob@&gt;=13 to glob@&gt;=11, so that copy dedupes to
      
      -  the root glob 14.0.6. commitizen keeps glob 7.2.3 and mocha keeps 10.5.0.
      
      - - The lockfile only loses entries: glob 11.1.0, path-scurry 2.0.2 and its
      
      -  lru-cache, jackspeak and @isaacs/cliui.
      
      - - Verified: npm@10 ci and npm ls are clean, glob.sync finds
      
      -  dist/component.js again, npm test passes 47 tests, and prod trivy stays at 0.
      
      - Refs GH-177
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/175) :- [fix(ci-cd): bump github actions to node 24 runtimes ](https://github.com/sourcefuse/loopback4-audit-log/commit/0ab721c5642d932aa00483f469e70b95d380b398) was commited on August 19, 2026 by [Piyush Singh Gaur](mailto:piyush.singh@sourcefuse.com)
    
      - Clears the &#34;Node.js 20 is deprecated&#34; GitHub Actions annotation by moving every
      
      - first-party action to a major that declares using: node24.
      
      - - bump actions/checkout from v4 to v5 in audit.yml, main.yml, release.yml,
      
      -  sync-docs.yaml and trivy.yaml
      
      - - bump actions/setup-node from v4 to v5 in audit.yml, main.yml and release.yml
      
      - - bump node-version from 22.x to 24.x in audit.yml
      
      - - bump node-version from &#39;22&#39; to &#39;24&#39; in release.yml
      
      - - drop the stale &#34;UPDATED to v4&#34; comment on the release.yml setup-node step
      
      - - leave the main.yml test matrix at [22, 24]; it already covers node 24 and
      
      -  dropping 22 would reduce coverage
      
      - - leave the SHA-pinned aquasecurity/trivy-action step untouched
      
      - GH-175
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v10.0.2](https://github.com/sourcefuse/loopback4-audit-log/compare/v10.0.1..v10.0.2) August 16, 2026
Welcome to the August 16, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/173) :- [fix(deps): move loopback and core packages from peer to direct deps ](https://github.com/sourcefuse/loopback4-audit-log/commit/e47b0f870cd955a197cc28d9c080320caf4c0081) was commited on August 16, 2026 by [Piyush Singh Gaur](mailto:piyush.singh@sourcefuse.com)
    
      - * fix(deps): move loopback and core packages from peer to direct deps
      
      - - remove the peerDependencies block and declare @loopback/boot,
      
      -  @loopback/core, @loopback/repository, @loopback/rest and
      
      -  @sourceloop/core as direct dependencies instead
      
      - - the peer on @sourceloop/core could not be resolved in consumer
      
      -  monorepos where @sourceloop/core is a local workspace package, which
      
      -  made npm error with ERESOLVE and blocked npm audit fix from running
      
      - - the peer was introduced in 9.1.0; releases up to 9.0.0 declared no
      
      -  peerDependencies at all, which is why the failure appeared only after
      
      -  consumers moved to ^9.1.0
      
      - GH-173
      
      - * fix(deps): override undici to clear trivy reported vulnerability
      
      - - add an undici ^6.27.0 override so the transitive copy resolves to a
      
      -  patched release instead of the vulnerable one trivy flagged
      
      - - regenerate package-lock.json to apply the override
      
      - - verified locally with the same command and config ci uses,
      
      -  trivy fs . --config trivy.yml, which now reports no fixable
      
      -  high or critical findings
      
      - GH-173
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v10.0.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v10.0.0..v10.0.1) June 30, 2026
Welcome to the June 30, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(deps): dummy commit ](https://github.com/sourcefuse/loopback4-audit-log/commit/3d47988c200e7704ef057ab454d36dbce1b926e4) was commited on June 30, 2026 by [Sourav](mailto:sourav.kashyap@sourcefuse.com)
    
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/170) :- [refactor(deps): update sourceloop core deps ](https://github.com/sourcefuse/loopback4-audit-log/commit/75dd095d9f7a0c8fc3cd85e0ca398f863c8a6749) was commited on June 24, 2026 by [Sourav](mailto:sourav.kashyap@sourcefuse.com)
    
      - update sourceloop core deps
      
      - GH-170
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v10.0.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v9.1.0..v10.0.0) June 24, 2026
Welcome to the June 24, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/168) :- [refactor(chore): remove Node js 20 support ](https://github.com/sourcefuse/loopback4-audit-log/commit/a016ec4327f18a151f226fe9605d14ebf0640cdb) was commited on June 16, 2026 by [Sourav](mailto:sourav.kashyap@sourcefuse.com)
    
      - remove Node js 20 support
      
      - BREAKING CHANGE: yes
      
      - GH-168
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v10.0.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v9.1.0..v10.0.0) June 16, 2026
Welcome to the June 16, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/168) :- [refactor(chore): remove Node js 20 support ](https://github.com/sourcefuse/loopback4-audit-log/commit/a016ec4327f18a151f226fe9605d14ebf0640cdb) was commited on June 16, 2026 by [Sourav](mailto:sourav.kashyap@sourcefuse.com)
    
      - remove Node js 20 support
      
      - BREAKING CHANGE: yes
      
      - GH-168
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v9.1.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v9.0.0..v9.1.0) April 21, 2026
Welcome to the April 21, 2026 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(deps): upgrade project dependencies to latest versions ](https://github.com/sourcefuse/loopback4-audit-log/commit/4c3cbb71e6a84adba6ae464977de3b8c0ca7cf32) was commited on April 21, 2026 by [Sourav](mailto:sourav.kashyap@sourcefuse.com)
    
      - * chore(deps): upgrade project dependencies to latest versions
      
      - upgrade project dependencies to latest versions
      
      - GH-165
      
      - * chore(deps): upgraded to latest dependencies, comment resolved
      
      - * chore(ci-cd): Modify npm ci command to ignore scripts
      
      - * chore(ci-cd): Change npm install to npm ci in release workflow
      
      - ---------
      
      - Co-authored-by: Vinay Gupta &lt;vinay.gupta@sourcefuse.com&gt; Co-authored-by:
      
      - yeshamavani &lt;83634146+yeshamavani@users.noreply.github.com&gt;
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [refactor(chore): fix audit vulnerability ](https://github.com/sourcefuse/loopback4-audit-log/commit/7f8d73f58cefeb9b73762d29b5953d613ac4f9a6) was commited on December 16, 2025 by [Piyush Singh Gaur](mailto:piyush.singh@sourcefuse.com)
    
      - Co-authored-by: Piyush Singh Gaur &lt;piyush.singh@Piyush-SFIN1664.local&gt;
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/161) :- [chore(ci-cd): trusted publisher using git oidc ](https://github.com/sourcefuse/loopback4-audit-log/commit/d031a913dcc7d12a4e9f4a9d77255829419d0deb) was commited on October 27, 2025 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - updated package json and workflow
      
      - GH-161
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [feat(ci-cd): add trivy scan ](https://github.com/sourcefuse/loopback4-audit-log/commit/a21005a7182fcc878376fad78738da596b3cd355) was commited on October 27, 2025 by [Vaibhav Bhalla](mailto:vaibhav.bhalla@sourcefuse.com)
    
      - add trivy scan instead of synk
      
      - GH-155
      
      - Co-authored-by: Vaibhav  Bhalla &lt;vaibhav.bhalla@SFSupports-MacBook-Air.local&gt; 
      
      - Co-authored-by: yeshamavani &lt;83634146+yeshamavani@users.noreply.github.com&gt;
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/157) :- [feat(ci-cd): add audit scan ](https://github.com/sourcefuse/loopback4-audit-log/commit/3a44a2d10f332c5902a3749acf98bdb1780388e0) was commited on October 27, 2025 by [Vaibhav Bhalla](mailto:vaibhav.bhalla@sourcefuse.com)
    
      - add audit scan
      
      - GH-157
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/149) :- [refactor(chore): fix audit vulnerability ](https://github.com/sourcefuse/loopback4-audit-log/commit/b73678931f674fe5a6db75d96a090c9641871d15) was commited on October 27, 2025 by [Vaibhav Bhalla](mailto:vaibhav.bhalla@sourcefuse.com)
    
      - fix audit vulnerability
      
      - GH-149
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v9.0.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.6..v9.0.0) September 12, 2025
Welcome to the September 12, 2025 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [refactor(chore): loopback packages version upgrade ](https://github.com/sourcefuse/loopback4-audit-log/commit/f7fc8669586a6b3b24177bb1a9bf4e5901e33fa6) was commited on September 12, 2025 by [Vaibhav Bhalla](mailto:vaibhav.bhalla@sourcefuse.com)
    
      - * refactor(chore): loopback packages version upgrade
      
      - version upgrade
      
      - BREAKING CHANGE: YES
      
      - GH-153
      
      - * refactor(chore): version upgrade
      
      - loopback packages version upgrade
      
      - BREAKING CHANGE: YES
      
      - GH-153
      
      - ---------
      
      - Co-authored-by: Vaibhav  Bhalla &lt;vaibhav.bhalla@192.168.0.235&gt;
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.6](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.5..v8.0.6) April 21, 2025
Welcome to the April 21, 2025 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [fix(core): make model and respository customizable ](https://github.com/sourcefuse/loopback4-audit-log/commit/661372d9b683bc0bff4e503540e3f2bcaced4c81) was commited on April 21, 2025 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - * fix(core): make model and resposiory customizable
      
      - now user can use the default as well as their custom respository
      
      - GH-121
      
      - * fix(core): readme in docs folder also updated
      
      - both the readme have to be in sync
      
      - GH-121
      
      - * feat(mixin): make model and repository customizable
      
      - update the docs
      
      - GH-121
      
      - ---------
      
      - Co-authored-by: Abir Ganguly &lt;abir.ganguly@sourcefuse.com&gt;
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/148) :- [fix(mixin): remove transaction from options before audit log ](https://github.com/sourcefuse/loopback4-audit-log/commit/b0bf0712354f4554463d2b923ba806020e088620) was commited on March 6, 2025 by [Sahil-SF](mailto:138437395+sf-sahil-jassal@users.noreply.github.com)
    
      - GH-148
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.5](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.4..v8.0.5) January 7, 2025
Welcome to the January 7, 2025 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Dynamic values to pass to extra fields.](https://github.com/sourcefuse/loopback4-audit-log/issues/141) :- [fix(mixin): pass the extra values via options ](https://github.com/sourcefuse/loopback4-audit-log/commit/6c5f6369f09abb2a847d70d7bcea895c12029b81) was commited on January 7, 2025 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - * fix(mixin): pass the extra values via options
      
      -  dynamically pass extra values to add to audit log model
      
      -  GH-141
      
      - * fix(ci-cd): updated the documentation
      
      -  update the readme
      
      -  GH-141
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.4](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.3..v8.0.4) December 20, 2024
Welcome to the December 20, 2024 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(deps): core version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/67598e5e53cf7dcba87edd0e97ac54d74445c912) was commited on December 20, 2024 by [Sunny Tyagi](mailto:107617248+Tyagi-Sunny@users.noreply.github.com)
    
      - * chore(deps): core version update
      
      -  core version update
      
      -  gh-0
      
      - * chore(deps): core update
      
      -  core update
      
      -  0
      
      - * chore(deps): jsdom update
      
      -  jsdom update
      
      -  0
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.3](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.2..v8.0.3) December 17, 2024
Welcome to the December 17, 2024 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(deps): version ](https://github.com/sourcefuse/loopback4-audit-log/commit/005f099e66a34792686a87c516e5174991e81b1c) was commited on December 17, 2024 by [Sunny Tyagi](mailto:107617248+Tyagi-Sunny@users.noreply.github.com)
    
      - version
      
      -  gh-0
      
  
  - [Add sonar and synk badges](https://github.com/sourcefuse/loopback4-audit-log/issues/96) :- [docs(chore): update the sonar and synk badges ](https://github.com/sourcefuse/loopback4-audit-log/commit/3a18394a0f1d7cf9c6a26d95a1e895647b7b4316) was commited on November 8, 2024 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - update the readme file in docs folder as well
      
      -  GH-96
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(docs): update the readme file ](https://github.com/sourcefuse/loopback4-audit-log/commit/a8db7bfda89ae692162b434bea6218528c5d5e7b) was commited on October 9, 2024 by [Muhammad Aaqil](mailto:aaqilcs102@gmail.com)
    
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.2](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.1..v8.0.2) June 4, 2024
Welcome to the June 4, 2024 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [loopback version updates](https://github.com/sourcefuse/loopback4-audit-log/issues/122) :- [chore(deps): loopback version updates ](https://github.com/sourcefuse/loopback4-audit-log/commit/0107338c7f75f758fa1168d10a91e3386597d83d) was commited on June 4, 2024 by [Surbhi](mailto:98279679+Surbhi-sharma1@users.noreply.github.com)
    
      - loopback version updates
      
      -  GH-122
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v8.0.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v8.0.0..v8.0.1) May 15, 2024
Welcome to the May 15, 2024 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Generate Changelog](https://github.com/sourcefuse/loopback4-audit-log/issues/118) :- [fix(ci-cd): rectify the remote origin ](https://github.com/sourcefuse/loopback4-audit-log/commit/c3452b16645dc2e5045d4be535c3aecc26af8ac0) was commited on May 15, 2024 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - change the remote origin in release workflow
      
      -  GH-118
      
  
  - [Generate Changelog](https://github.com/sourcefuse/loopback4-audit-log/issues/118) :- [fix(ci-cd): add step to generate changelog ](https://github.com/sourcefuse/loopback4-audit-log/commit/53fa94d153605c40ffe4dfb6c9a982d72e0b8b09) was commited on May 15, 2024 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - after release generate changelog
      
      -  GH-118
      
  
  - [Copy the Readme to root as well](https://github.com/sourcefuse/loopback4-audit-log/issues/116) :- [docs(chore): copy the Readme to root as well ](https://github.com/sourcefuse/loopback4-audit-log/commit/5bb6be82aa53652baf44807dc97105c6f0d56657) was commited on May 13, 2024 by [arpit1503khanna](mailto:108673359+arpit1503khanna@users.noreply.github.com)
    
      - copy the Readme to root as well
      
      -  GH-116
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v5.2.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v5.1.2..v5.2.0) August 7, 2023
Welcome to the August 7, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Make actor field selection configurable](https://github.com/sourcefuse/loopback4-audit-log/issues/68) :- [feat(mixin): making the actor field configurable ](https://github.com/sourcefuse/loopback4-audit-log/commit/c6a2e4bc09232c2b1c90b81fa4714fc0bba67e02) was commited on August 7, 2023 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - * feat(mixin): feat(mixin): making the actor field configurable
      
      -  added a key to that can be bounded to key of user that can be set as actor
      
      - GH-68
      
      -  GH-68
      
      - * feat(mixin): docs(mixin): add docs about how to configure actor id key
      
      -  steps explaining how to pass the actor id via the repository constructor to
      
      - change its value
      
      - GH-68
      
      -  GH-68
      
      - * feat(mixin): added delete all hard and delete by id hard
      
      -  in case current user is not available then can be passed through options
      
      -  GH-68
      
      - * feat(mixin): making the actor field configurable
      
      -  adding a separate function for actor to avoid repetition
      
      -  GH-68
      
      - * feat(mixin): making actor id configurable
      
      -  get actor from a private method
      
      -  GH-68
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [](https://github.com/sourcefuse/loopback4-audit-log/commit/3071b66793ca0aa2d182d55cee86e93d228dc256) was commited on August 1, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [](https://github.com/sourcefuse/loopback4-audit-log/commit/be3a79d179546ef0efc60e82390ac532964ec46a) was commited on August 1, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [Add catalog-info.yaml config file ](https://github.com/sourcefuse/loopback4-audit-log/commit/582eeec9a7ec6de8f00c1eb20bf8b0ebfb76ebd1) was commited on August 1, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
      - * Add catalog-info.yaml config file
      
      - * Update catalog-info.yaml
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v5.1.2](https://github.com/sourcefuse/loopback4-audit-log/compare/v5.1.1..v5.1.2) July 14, 2023
Welcome to the July 14, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Add ARC Branding in README](https://github.com/sourcefuse/loopback4-audit-log/issues/75) :- [docs(chore): add arc branding ](https://github.com/sourcefuse/loopback4-audit-log/commit/6286259c2c920b0d040708436139c5c5f14680d1) was commited on July 14, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
      - with badges
      
      -  GH-75
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [chore(deps): loopback version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/de5283fecde28ad05d009c79f5df4c71b1329f7f) was commited on July 14, 2023 by [Surbhi](mailto:98279679+Surbhi-sharma1@users.noreply.github.com)
    
      - * chore(deps): loopback version update
      
      -  loopback version update
      
      -  GH-55
      
      - * fix(deps): resolve tslib conflict
      
      -  to use 2.5.3
      
      -  GH-0
      
      - ---------
      
      -  Co-authored-by: Shubham P &lt;shubham.prajapat@sourcefuse.com&gt;
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/) :- [fix: upgrade tslib from 2.5.2 to 2.5.3 ](https://github.com/sourcefuse/loopback4-audit-log/commit/54a5a65e0ba67968e66e08352fa929b59502a25e) was commited on July 13, 2023 by [samarpan-b](mailto:39519829+samarpan-b@users.noreply.github.com)
    
      - Snyk has created this PR to upgrade tslib from 2.5.2 to 2.5.3.
      
      -  See this package in npm:
      
      - https://www.npmjs.com/package/tslib
      
      -  See this project in Snyk:
      
      - https://app.snyk.io/org/ashishkaushik/project/5125c396-2567-4bb3-a9fd-fb5d5012df2a?utm_source=github&amp;utm_medium=referral&amp;page=upgrade-pr
      
      -  Co-authored-by: snyk-bot &lt;snyk-bot@snyk.io&gt;
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v5.1.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v5.1.0..v5.1.1) June 7, 2023
Welcome to the June 7, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Loopback version update](https://github.com/sourcefuse/loopback4-audit-log/issues/55) :- [chore(deps): loopback version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/c671736349c51476bcf573d20f2329888ad8a79b) was commited on June 1, 2023 by [RaghavaroraSF](mailto:97958393+RaghavaroraSF@users.noreply.github.com)
    
      - * chore(deps): loopback version update
      
      -  Loopback version updates
      
      -  GH-55
      
      - * chore(deps): loopback version update
      
      -  Loopback version update
      
      -  GH-55
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v5.1.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v5.0.0..v5.1.0) May 25, 2023
Welcome to the May 25, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Provide Sequelize Support](https://github.com/sourcefuse/loopback4-audit-log/issues/69) :- [feat(sequelize): add sequelize support ](https://github.com/sourcefuse/loopback4-audit-log/commit/1508e210780a0e9326729594ba35b4f5f155aa92) was commited on May 25, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
      - modified mixin argument type to accept non default crud repositories
      
      - added
      
      - directory import syntax to provide sequelize specific artifacts
      
      -  GH-69
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v4.0.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v4.0.0..v4.0.1) April 25, 2023
Welcome to the April 25, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Loopback version update](https://github.com/sourcefuse/loopback4-audit-log/issues/55) :- [chore(deps): update `@loopback/repository` version ](https://github.com/sourcefuse/loopback4-audit-log/commit/cc6f9cc78253de3257db25c77b8066672d8845eb) was commited on April 25, 2023 by [Shubham P](mailto:shubham.prajapat@sourcefuse.com)
    
      - to use the latest one
      
      -  GH-55
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v4.0.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.2.3..v4.0.0) April 25, 2023
Welcome to the April 25, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Add Audit Log Mixin Wrapper Around Audit Log Mixin](https://github.com/sourcefuse/loopback4-audit-log/issues/57) :- [feat(mixin): add conditional audit repository mixin ](https://github.com/sourcefuse/loopback4-audit-log/commit/10257b6094df79497d30084cc42f3e15eef34e0c) was commited on April 25, 2023 by [Sunny Tyagi](mailto:107617248+Tyagi-Sunny@users.noreply.github.com)
    
      - To be used when the actual audit mixin is to be applied conditionally from the
      
      - flag from the environment variables
      
      - rather than the code.
      
      -  BREAKING CHANGE:
      
      - Audit Repository Mixin return type changed and now is being
      
      - returned as an abstract class. This
      
      - doesn&#39;t affect 99% of the users because in
      
      - crud repositories this mixin is already applied on the base class. Only those
      
      - who are directly assigning the mixin-ed class to some variable will have the
      
      - type error showing them.
      
      -  GH-57
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v3.2.3](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.2.2..v3.2.3) April 24, 2023
Welcome to the April 24, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Loopback version update](https://github.com/sourcefuse/loopback4-audit-log/issues/55) :- [chore(deps): loopback version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/681b74b1d582b95effa1fd4f4cb691a7a1828f93) was commited on April 24, 2023 by [RaghavaroraSF](mailto:97958393+RaghavaroraSF@users.noreply.github.com)
    
      - loopback version update
      
      -  GH-55
      
  
  - [Fix Sonar Quality Gate](https://github.com/sourcefuse/loopback4-audit-log/issues/47) :- [fix(chore): fixing sonar smells ](https://github.com/sourcefuse/loopback4-audit-log/commit/f7ac73a6566c1341b4c296b777989e527b7ff4bc) was commited on March 21, 2023 by [arpit1503khanna](mailto:108673359+arpit1503khanna@users.noreply.github.com)
    
      - * fix(chore): fixing sonar smells
      
      -  resolving sonar smells to improve quality gate
      
      -  GH-47
      
      - * fix(chore): fixing sonar smells
      
      -  resolving sonar smells to improve quality gate
      
      -  GH-47
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v3.2.2](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.2.1..v3.2.2) March 13, 2023
Welcome to the March 13, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [loopback version update](https://github.com/sourcefuse/loopback4-audit-log/issues/52) :- [chore(deps): loopback version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/61a802203253499c8220602d43a0d0de77bbc8e4) was commited on March 13, 2023 by [Gautam Agarwal](mailto:108651274+gautam23-sf@users.noreply.github.com)
    
      - loopback version update
      
      -  GH-52
      
  
  - [Stale Bot missing in the repository](https://github.com/sourcefuse/loopback4-audit-log/issues/50) :- [chore(chore): add github stale bot ](https://github.com/sourcefuse/loopback4-audit-log/commit/ca66df2e24876ab18e8bd0ab01438155469ad78e) was commited on February 27, 2023 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - Added stale.yml file to configure stale options
      
      -  GH-50
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v3.2.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.2.0..v3.2.1) February 17, 2023
Welcome to the February 17, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [Correct the changelog Format](https://github.com/sourcefuse/loopback4-audit-log/issues/48) :- [fix(chore): correct the changelog format ](https://github.com/sourcefuse/loopback4-audit-log/commit/3e3d492689e670707f01e909218e159a78d33778) was commited on February 17, 2023 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - now issue description will be visible
      
      -  GH-48
      
  
  - [Package Update - loopback4-audit-log](https://github.com/sourcefuse/loopback4-audit-log/issues/45) :- [fix(chore): remove all current vulnerability of loopback4-audit-log ](https://github.com/sourcefuse/loopback4-audit-log/commit/88435374115061a0562729a45dfc1b597866dba1) was commited on February 17, 2023 by [Sunny Tyagi](mailto:107617248+Tyagi-Sunny@users.noreply.github.com)
    
      - * fix(chore): remove all curent vulnerability of loopback4-audit-log
      
      -  remove all curent vulnerability of loopback4-audit-log
      
      -  GH-45
      
      - * chore(deps): loopback package update
      
      -  loopback package update
      
      -  GH-45
      
  
Clink on the above links to understand the changes in detail.
  ___

## Release [v3.2.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.6..v3.2.0) January 10, 2023
Welcome to the January 10, 2023 release of loopback4-audit-log. There are many updates in this version that we hope you will like, the key highlights include:

  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/-43) :- [chore(deps): loopback version update ](https://github.com/sourcefuse/loopback4-audit-log/commit/33ef560fabf796b6d31ce8a2deb9e888bf24200b) was commited on January 10, 2023 by [Surbhi Sharma](mailto:98279679+Surbhi-sharma1@users.noreply.github.com)
    
      - updated version of the lb4 dependencies to the latest.
      
      -  GH-43
      
  
  - [](https://github.com/sourcefuse/loopback4-audit-log/issues/-39) :- [feat(chore): custom change log ](https://github.com/sourcefuse/loopback4-audit-log/commit/b8b9a8a8596c65998c5fcee0b7be7da85cc8b220) was commited on January 9, 2023 by [yeshamavani](mailto:83634146+yeshamavani@users.noreply.github.com)
    
      - * feat(chore): custom change log
      
      -  The change log will now have issues as well as commit for the change
      
      - this is customizable in the
      
      - md file
      
      -  GH-39
      
      - * feat(chore): now we will generate out custom changelog
      
      -  using git-release-notes npm package for this
      
      -  GH-39
      
  
Clink on the above links to understand the changes in detail.
  ___

## [3.1.6](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.5...v3.1.6) (2022-12-05)

## [3.1.5](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.4...v3.1.5) (2022-11-03)


### Bug Fixes

* **core:** reduce the updateById 3 DB calls to 2 ([#36](https://github.com/sourcefuse/loopback4-audit-log/issues/36)) ([f0ab446](https://github.com/sourcefuse/loopback4-audit-log/commit/f0ab4467cd952fbf686baf7005dc2079224ba087)), closes [#33](https://github.com/sourcefuse/loopback4-audit-log/issues/33) [#33](https://github.com/sourcefuse/loopback4-audit-log/issues/33)

## [3.1.4](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.3...v3.1.4) (2022-10-31)

## [3.1.3](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.2...v3.1.3) (2022-09-09)

## [3.1.2](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.1...v3.1.2) (2022-06-24)


### Bug Fixes

* **component:** missing return type ([fb9b16a](https://github.com/sourcefuse/loopback4-audit-log/commit/fb9b16ac3bd1e30134e10e74b0ef13efc008544b)), closes [#0](https://github.com/sourcefuse/loopback4-audit-log/issues/0)

## [3.1.1](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.1.0...v3.1.1) (2022-06-17)

# [3.1.0](https://github.com/sourcefuse/loopback4-audit-log/compare/v3.0.3...v3.1.0) (2022-05-26)


### Features

* **ci-cd:** semantic-release ([#15](https://github.com/sourcefuse/loopback4-audit-log/issues/15)) ([2979d42](https://github.com/sourcefuse/loopback4-audit-log/commit/2979d42c282286fad4d0b9602f8c0fbecd8c459d)), closes [#14](https://github.com/sourcefuse/loopback4-audit-log/issues/14)