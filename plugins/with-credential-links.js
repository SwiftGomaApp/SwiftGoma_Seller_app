// Links the app to the seller website so iCloud Keychain and Google Password
// Manager offer and save the same logins in the app and on the site.
// The website must serve the matching files (see .github/CONTRIBUTING.md):
//   https://<domain>/.well-known/apple-app-site-association
//   https://<domain>/.well-known/assetlinks.json
const {
  AndroidConfig,
  withAndroidManifest,
  withEntitlementsPlist,
  withStringsXml,
} = require("expo/config-plugins");

const ASSOCIATED_DOMAINS = "com.apple.developer.associated-domains";
const ASSET_STATEMENTS = "asset_statements";

function withIosWebCredentials(config, domain) {
  return withEntitlementsPlist(config, (mod) => {
    const entry = `webcredentials:${domain}`;
    const domains = mod.modResults[ASSOCIATED_DOMAINS] ?? [];
    if (!domains.includes(entry)) domains.push(entry);
    mod.modResults[ASSOCIATED_DOMAINS] = domains;
    return mod;
  });
}

function withAndroidAssetStatements(config, domain) {
  const statements = JSON.stringify([
    { include: `https://${domain}/.well-known/assetlinks.json` },
  ]);

  config = withStringsXml(config, (mod) => {
    mod.modResults = AndroidConfig.Strings.setStringItem(
      [
        AndroidConfig.Resources.buildResourceItem({
          name: ASSET_STATEMENTS,
          value: statements,
        }),
      ],
      mod.modResults,
    );
    return mod;
  });

  return withAndroidManifest(config, (mod) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(
      mod.modResults,
    );
    AndroidConfig.Manifest.addMetaDataItemToMainApplication(
      app,
      ASSET_STATEMENTS,
      `@string/${ASSET_STATEMENTS}`,
      "resource",
    );
    return mod;
  });
}

module.exports = function withCredentialLinks(config, { domain } = {}) {
  if (!domain) throw new Error("with-credential-links: `domain` is required");
  config = withIosWebCredentials(config, domain);
  return withAndroidAssetStatements(config, domain);
};
