// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated extension model for @swamp/azure/app/container-app-auth-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/authConfigs.
 *
 * Configuration settings for the Azure ContainerApp Service Authentication / Authorization feature.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs/{authConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs/{authConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs/{authConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "list:listByContainerApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/authConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/authConfigs/{authConfigName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
      "authConfigName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.platform",
        "2022-03-01",
        null,
      ],
      [
        "properties.platform.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.platform.runtimeVersion",
        "2022-03-01",
        null,
      ],
      [
        "properties.globalValidation",
        "2022-03-01",
        null,
      ],
      [
        "properties.globalValidation.unauthenticatedClientAction",
        "2022-03-01",
        null,
      ],
      [
        "properties.globalValidation.redirectToProvider",
        "2022-03-01",
        null,
      ],
      [
        "properties.globalValidation.excludedPaths",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.openIdIssuer",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.clientSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.clientSecretCertificateThumbprint",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.clientSecretCertificateSubjectAlternativeName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.registration.clientSecretCertificateIssuer",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.login.loginParameters",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.login.disableWWWAuthenticate",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.jwtClaimChecks",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.jwtClaimChecks.allowedGroups",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.jwtClaimChecks.allowedClientApplications",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.allowedAudiences",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.defaultAuthorizationPolicy",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.defaultAuthorizationPolicy.allowedPrincipals",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.defaultAuthorizationPolicy.allowedPrincipals.groups",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.defaultAuthorizationPolicy.allowedPrincipals.identities",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.validation.defaultAuthorizationPolicy.allowedApplications",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureActiveDirectory.isAutoProvisioned",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.registration.appId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.registration.appSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.graphApiVersion",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.facebook.login.scopes",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.registration.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.registration.clientSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.gitHub.login.scopes",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.registration.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.registration.clientSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.login.scopes",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.validation",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.google.validation.allowedAudiences",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.twitter",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.twitter.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.twitter.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.twitter.registration.consumerKey",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.twitter.registration.consumerSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.registration.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.registration.clientSecretSettingName",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.apple.login.scopes",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureStaticWebApps",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureStaticWebApps.enabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureStaticWebApps.registration",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.azureStaticWebApps.registration.clientId",
        "2022-03-01",
        null,
      ],
      [
        "properties.identityProviders.customOpenIdConnectProviders",
        "2022-03-01",
        null,
      ],
      [
        "properties.login",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.routes",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.routes.logoutEndpoint",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.tokenStore",
        "2024-03-01",
        null,
      ],
      [
        "properties.login.tokenStore.enabled",
        "2024-03-01",
        null,
      ],
      [
        "properties.login.tokenStore.tokenRefreshExtensionHours",
        "2024-03-01",
        null,
      ],
      [
        "properties.login.tokenStore.azureBlobStorage",
        "2024-03-01",
        null,
      ],
      [
        "properties.login.tokenStore.azureBlobStorage.sasUrlSettingName",
        "2024-03-01",
        null,
      ],
      [
        "properties.login.tokenStore.azureBlobStorage.blobContainerUri",
        "2026-07-01",
        null,
      ],
      [
        "properties.login.tokenStore.azureBlobStorage.clientId",
        "2026-07-01",
        null,
      ],
      [
        "properties.login.tokenStore.azureBlobStorage.managedIdentityResourceId",
        "2026-07-01",
        null,
      ],
      [
        "properties.login.preserveUrlFragmentsForLogins",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.allowedExternalRedirectUrls",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.cookieExpiration",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.cookieExpiration.convention",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.cookieExpiration.timeToExpiration",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.nonce",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.nonce.validateNonce",
        "2022-03-01",
        null,
      ],
      [
        "properties.login.nonce.nonceExpirationInterval",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.requireHttps",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.routes",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.routes.apiPrefix",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.forwardProxy",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.forwardProxy.convention",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.forwardProxy.customHostHeaderName",
        "2022-03-01",
        null,
      ],
      [
        "properties.httpSettings.forwardProxy.customProtoHeaderName",
        "2022-03-01",
        null,
      ],
      [
        "properties.encryptionSettings",
        "2024-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.containerAppAuthEncryptionSecretName",
        "2024-03-01",
        null,
      ],
      [
        "properties.encryptionSettings.containerAppAuthSigningSecretName",
        "2024-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthPlatformInput = z.object({
  "enabled": z.boolean().describe(
    "<code>true</code> if the Authentication / Authorization feature is enabled for the current app; otherwise, <code>false</code>.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "The RuntimeVersion of the Authentication / Authorization feature in use for the current app.\nThe setting in this value can control the behavior of certain features in the Authentication / Authorization module.",
  ).nullish(),
});

const GlobalValidationInput = z.object({
  "unauthenticatedClientAction": z.enum([
    "RedirectToLoginPage",
    "AllowAnonymous",
    "Return401",
    "Return403",
  ]).describe(
    "The action to take when an unauthenticated client attempts to access the app.",
  ).nullish(),
  "redirectToProvider": z.string().describe(
    'The default authentication provider to use when multiple providers are configured.\nThis setting is only needed if multiple providers are configured and the unauthenticated client\naction is set to "RedirectToLoginPage".',
  ).nullish(),
  "excludedPaths": z.array(z.string()).describe(
    "The paths for which unauthenticated flow would not be redirected to the login page.",
  ).nullish(),
});

const AzureActiveDirectoryRegistrationInput = z.object({
  "openIdIssuer": z.string().describe(
    "The OpenID Connect Issuer URI that represents the entity which issues access tokens for this application.\nWhen using Azure Active Directory, this value is the URI of the directory tenant, e.g. https://login.microsoftonline.com/v2.0/{tenant-guid}/.\nThis URI is a case-sensitive identifier for the token issuer.\nMore information on OpenID Connect Discovery: http://openid.net/specs/openid-connect-discovery-1_0.html",
  ).nullish(),
  "clientId": z.string().describe(
    "The Client ID of this relying party application, known as the client_id.\nThis setting is required for enabling OpenID Connection authentication with Azure Active Directory or\nother 3rd party OpenID Connect providers.\nMore information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html",
  ).nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret of the relying party application.",
  ).nullish(),
  "clientSecretCertificateThumbprint": z.string().describe(
    "An alternative to the client secret, that is the thumbprint of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret. It is also optional.",
  ).nullish(),
  "clientSecretCertificateSubjectAlternativeName": z.string().describe(
    "An alternative to the client secret thumbprint, that is the subject alternative name of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret Certificate Thumbprint. It is also optional.",
  ).nullish(),
  "clientSecretCertificateIssuer": z.string().describe(
    "An alternative to the client secret thumbprint, that is the issuer of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret Certificate Thumbprint. It is also optional.",
  ).nullish(),
});

const AzureActiveDirectoryLoginInput = z.object({
  "loginParameters": z.array(z.string()).describe(
    'Login parameters to send to the OpenID Connect authorization endpoint when\na user logs in. Each parameter must be in the form "key=value".',
  ).nullish(),
  "disableWWWAuthenticate": z.boolean().describe(
    "<code>true</code> if the www-authenticate provider should be omitted from the request; otherwise, <code>false</code>.",
  ).nullish(),
});

const JwtClaimChecksInput = z.object({
  "allowedGroups": z.array(z.string()).describe(
    "The list of the allowed groups.",
  ).nullish(),
  "allowedClientApplications": z.array(z.string()).describe(
    "The list of the allowed client applications.",
  ).nullish(),
});

const AllowedPrincipalsInput = z.object({
  "groups": z.array(z.string()).describe("The list of the allowed groups.")
    .nullish(),
  "identities": z.array(z.string()).describe(
    "The list of the allowed identities.",
  ).nullish(),
});

const DefaultAuthorizationPolicyInput = z.object({
  "allowedPrincipals": AllowedPrincipalsInput.describe(
    "The configuration settings of the Azure Active Directory allowed principals.",
  ).nullish(),
  "allowedApplications": z.array(z.string()).describe(
    "The configuration settings of the Azure Active Directory allowed applications.",
  ).nullish(),
});

const AzureActiveDirectoryValidationInput = z.object({
  "jwtClaimChecks": JwtClaimChecksInput.describe(
    "The configuration settings of the checks that should be made while validating the JWT Claims.",
  ).nullish(),
  "allowedAudiences": z.array(z.string()).describe(
    "The list of audiences that can make successful authentication/authorization requests.",
  ).nullish(),
  "defaultAuthorizationPolicy": DefaultAuthorizationPolicyInput.describe(
    "The configuration settings of the default authorization policy.",
  ).nullish(),
});

const AzureActiveDirectoryInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Azure Active Directory provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AzureActiveDirectoryRegistrationInput.describe(
    "The configuration settings of the Azure Active Directory app registration.",
  ).nullish(),
  "login": AzureActiveDirectoryLoginInput.describe(
    "The configuration settings of the Azure Active Directory login flow.",
  ).nullish(),
  "validation": AzureActiveDirectoryValidationInput.describe(
    "The configuration settings of the Azure Active Directory token validation flow.",
  ).nullish(),
  "isAutoProvisioned": z.boolean().describe(
    "Gets a value indicating whether the Azure AD configuration was auto-provisioned using 1st party tooling.\nThis is an internal flag primarily intended to support the Azure Management Portal. Users should not\nread or write to this property.",
  ).nullish(),
});

const AppRegistrationInput = z.object({
  "appId": z.string().describe("The App ID of the app used for login.")
    .nullish(),
  "appSecretSettingName": z.string().describe(
    "The app setting name that contains the app secret.",
  ).nullish(),
});

const LoginScopesInput = z.object({
  "scopes": z.array(z.string()).describe(
    "A list of the scopes that should be requested while authenticating.",
  ).nullish(),
});

const FacebookInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Facebook provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AppRegistrationInput.describe(
    "The configuration settings of the app registration for the Facebook provider.",
  ).nullish(),
  "graphApiVersion": z.string().describe(
    "The version of the Facebook api to be used while logging in.",
  ).nullish(),
  "login": LoginScopesInput.describe(
    "The configuration settings of the login flow.",
  ).nullish(),
});

const ClientRegistrationInput = z.object({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret.",
  ).nullish(),
});

const GitHubInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the GitHub provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": ClientRegistrationInput.describe(
    "The configuration settings of the app registration for the GitHub provider.",
  ).nullish(),
  "login": LoginScopesInput.describe(
    "The configuration settings of the login flow.",
  ).nullish(),
});

const AllowedAudiencesValidationInput = z.object({
  "allowedAudiences": z.array(z.string()).describe(
    "The configuration settings of the allowed list of audiences from which to validate the JWT token.",
  ).nullish(),
});

const GoogleInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Google provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": ClientRegistrationInput.describe(
    "The configuration settings of the app registration for the Google provider.",
  ).nullish(),
  "login": LoginScopesInput.describe(
    "The configuration settings of the login flow.",
  ).nullish(),
  "validation": AllowedAudiencesValidationInput.describe(
    "The configuration settings of the Azure Active Directory token validation flow.",
  ).nullish(),
});

const TwitterRegistrationInput = z.object({
  "consumerKey": z.string().describe(
    "The OAuth 1.0a consumer key of the Twitter application used for sign-in.\nThis setting is required for enabling Twitter Sign-In.\nTwitter Sign-In documentation: https://dev.twitter.com/web/sign-in",
  ).nullish(),
  "consumerSecretSettingName": z.string().describe(
    "The app setting name that contains the OAuth 1.0a consumer secret of the Twitter\napplication used for sign-in.",
  ).nullish(),
});

const TwitterInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Twitter provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": TwitterRegistrationInput.describe(
    "The configuration settings of the app registration for the Twitter provider.",
  ).nullish(),
});

const AppleRegistrationInput = z.object({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret.",
  ).nullish(),
});

const AppleInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Apple provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AppleRegistrationInput.describe(
    "The configuration settings of the Apple registration.",
  ).nullish(),
  "login": LoginScopesInput.describe(
    "The configuration settings of the login flow.",
  ).nullish(),
});

const AzureStaticWebAppsRegistrationInput = z.object({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
});

const AzureStaticWebAppsInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Azure Static Web Apps provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AzureStaticWebAppsRegistrationInput.describe(
    "The configuration settings of the Azure Static Web Apps registration.",
  ).nullish(),
});

const OpenIdConnectClientCredentialInput = z.object({
  "method": z.literal("ClientSecretPost").describe(
    "The method that should be used to authenticate the user.",
  ).nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting that contains the client secret for the custom Open ID Connect provider.",
  ).nullish(),
});

const OpenIdConnectConfigInput = z.object({
  "authorizationEndpoint": z.string().describe(
    "The endpoint to be used to make an authorization request.",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "The endpoint to be used to request a token.",
  ).nullish(),
  "issuer": z.string().describe("The endpoint that issues the token.")
    .nullish(),
  "certificationUri": z.string().describe(
    "The endpoint that provides the keys necessary to validate the token.",
  ).nullish(),
  "wellKnownOpenIdConfiguration": z.string().describe(
    "The endpoint that contains all the configuration endpoints for the provider.",
  ).nullish(),
});

const OpenIdConnectRegistrationInput = z.object({
  "clientId": z.string().describe(
    "The client id of the custom Open ID Connect provider.",
  ).nullish(),
  "clientCredential": OpenIdConnectClientCredentialInput.describe(
    "The authentication credentials of the custom Open ID Connect provider.",
  ).nullish(),
  "openIdConnectConfiguration": OpenIdConnectConfigInput.describe(
    "The configuration settings of the endpoints used for the custom Open ID Connect provider.",
  ).nullish(),
});

const OpenIdConnectLoginInput = z.object({
  "nameClaimType": z.string().describe(
    "The name of the claim that contains the users name.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "A list of the scopes that should be requested while authenticating.",
  ).nullish(),
});

const CustomOpenIdConnectProviderInput = z.object({
  "enabled": z.boolean().describe(
    "<code>false</code> if the custom Open ID provider provider should not be enabled; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": OpenIdConnectRegistrationInput.describe(
    "The configuration settings of the app registration for the custom Open ID Connect provider.",
  ).nullish(),
  "login": OpenIdConnectLoginInput.describe(
    "The configuration settings of the login flow of the custom Open ID Connect provider.",
  ).nullish(),
});

const IdentityProvidersInput = z.object({
  "azureActiveDirectory": AzureActiveDirectoryInput.describe(
    "The configuration settings of the Azure Active directory provider.",
  ).nullish(),
  "facebook": FacebookInput.describe(
    "The configuration settings of the Facebook provider.",
  ).nullish(),
  "gitHub": GitHubInput.describe(
    "The configuration settings of the GitHub provider.",
  ).nullish(),
  "google": GoogleInput.describe(
    "The configuration settings of the Google provider.",
  ).nullish(),
  "twitter": TwitterInput.describe(
    "The configuration settings of the Twitter provider.",
  ).nullish(),
  "apple": AppleInput.describe(
    "The configuration settings of the Apple provider.",
  ).nullish(),
  "azureStaticWebApps": AzureStaticWebAppsInput.describe(
    "The configuration settings of the Azure Static Web Apps provider.",
  ).nullish(),
  "customOpenIdConnectProviders": z.record(
    z.string(),
    CustomOpenIdConnectProviderInput.nullable(),
  ).describe(
    "The map of the name of the alias of each custom Open ID Connect provider to the\nconfiguration settings of the custom Open ID Connect provider.",
  ).nullish(),
});

const LoginRoutesInput = z.object({
  "logoutEndpoint": z.string().describe(
    "The endpoint at which a logout request should be made.",
  ).nullish(),
});

const BlobStorageTokenStoreInput = z.object({
  "sasUrlSettingName": z.string().describe(
    "The name of the app secrets containing the SAS URL of the blob storage containing the tokens.",
  ).nullish(),
  "blobContainerUri": z.string().describe(
    "The URI of the blob storage containing the tokens. Should not be used along with sasUrlSettingName.",
  ).nullish(),
  "clientId": z.string().describe(
    "The Client ID of a User-Assigned Managed Identity. Should not be used along with managedIdentityResourceId.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The Resource ID of a User-Assigned Managed Identity. Should not be used along with clientId.",
  ).nullish(),
});

const TokenStoreInput = z.object({
  "enabled": z.boolean().describe(
    "<code>true</code> to durably store platform-specific security tokens that are obtained during login flows; otherwise, <code>false</code>.\nThe default is <code>false</code>.",
  ).nullish(),
  "tokenRefreshExtensionHours": z.number().describe(
    "The number of hours after session token expiration that a session token can be used to\ncall the token refresh API. The default is 72 hours.",
  ).nullish(),
  "azureBlobStorage": BlobStorageTokenStoreInput.describe(
    "The configuration settings of the storage of the tokens if blob storage is used.",
  ).nullish(),
});

const CookieExpirationInput = z.object({
  "convention": z.enum(["FixedTime", "IdentityProviderDerived"]).describe(
    "The convention used when determining the session cookie's expiration.",
  ).nullish(),
  "timeToExpiration": z.string().describe(
    "The time after the request is made when the session cookie should expire.",
  ).nullish(),
});

const NonceInput = z.object({
  "validateNonce": z.boolean().describe(
    "<code>false</code> if the nonce should not be validated while completing the login flow; otherwise, <code>true</code>.",
  ).nullish(),
  "nonceExpirationInterval": z.string().describe(
    "The time after the request is made when the nonce should expire.",
  ).nullish(),
});

const LoginInput = z.object({
  "routes": LoginRoutesInput.describe(
    "The routes that specify the endpoints used for login and logout requests.",
  ).nullish(),
  "tokenStore": TokenStoreInput.describe(
    "The configuration settings of the token store.",
  ).nullish(),
  "preserveUrlFragmentsForLogins": z.boolean().describe(
    "<code>true</code> if the fragments from the request are preserved after the login request is made; otherwise, <code>false</code>.",
  ).nullish(),
  "allowedExternalRedirectUrls": z.array(z.string()).describe(
    "External URLs that can be redirected to as part of logging in or logging out of the app. Note that the query string part of the URL is ignored.\nThis is an advanced setting typically only needed by Windows Store application backends.\nNote that URLs within the current domain are always implicitly allowed.",
  ).nullish(),
  "cookieExpiration": CookieExpirationInput.describe(
    "The configuration settings of the session cookie's expiration.",
  ).nullish(),
  "nonce": NonceInput.describe(
    "The configuration settings of the nonce used in the login flow.",
  ).nullish(),
});

const HttpSettingsRoutesInput = z.object({
  "apiPrefix": z.string().describe(
    "The prefix that should precede all the authentication/authorization paths.",
  ).nullish(),
});

const ForwardProxyInput = z.object({
  "convention": z.enum(["NoProxy", "Standard", "Custom"]).describe(
    "The convention used to determine the url of the request made.",
  ).nullish(),
  "customHostHeaderName": z.string().describe(
    "The name of the header containing the host of the request.",
  ).nullish(),
  "customProtoHeaderName": z.string().describe(
    "The name of the header containing the scheme of the request.",
  ).nullish(),
});

const HttpSettingsInput = z.object({
  "requireHttps": z.boolean().describe(
    "<code>false</code> if the authentication/authorization responses not having the HTTPS scheme are permissible; otherwise, <code>true</code>.",
  ).nullish(),
  "routes": HttpSettingsRoutesInput.describe(
    "The configuration settings of the paths HTTP requests.",
  ).nullish(),
  "forwardProxy": ForwardProxyInput.describe(
    "The configuration settings of a forward proxy used to make the requests.",
  ).nullish(),
});

const EncryptionSettingsInput = z.object({
  "containerAppAuthEncryptionSecretName": z.string().describe(
    "The secret name which is referenced for EncryptionKey.",
  ).nullish(),
  "containerAppAuthSigningSecretName": z.string().describe(
    "The secret name which is referenced for SigningKey.",
  ).nullish(),
});

const AuthConfigPropertiesInput = z.object({
  "platform": AuthPlatformInput.describe(
    "The configuration settings of the platform of ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "globalValidation": GlobalValidationInput.describe(
    "The configuration settings that determines the validation flow of users using  Service Authentication/Authorization.",
  ).nullish(),
  "identityProviders": IdentityProvidersInput.describe(
    "The configuration settings of each of the identity providers used to configure ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "login": LoginInput.describe(
    "The configuration settings of the login flow of users using ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "httpSettings": HttpSettingsInput.describe(
    "The configuration settings of the HTTP requests for authentication and authorization requests made against ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "encryptionSettings": EncryptionSettingsInput.describe(
    "The configuration settings of the secrets references of encryption key and signing key for ContainerApp Service Authentication/Authorization.",
  ).nullish(),
});

const AuthPlatformCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const GlobalValidationCreate: z.ZodType = z.object({
  "unauthenticatedClientAction": z.string().nullish(),
  "redirectToProvider": z.string().nullish(),
  "excludedPaths": z.array(z.string()).nullish(),
});

const AzureActiveDirectoryRegistrationCreate: z.ZodType = z.object({
  "openIdIssuer": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecretSettingName": z.string().nullish(),
  "clientSecretCertificateThumbprint": z.string().nullish(),
  "clientSecretCertificateSubjectAlternativeName": z.string().nullish(),
  "clientSecretCertificateIssuer": z.string().nullish(),
});

const AzureActiveDirectoryLoginCreate: z.ZodType = z.object({
  "loginParameters": z.array(z.string()).nullish(),
  "disableWWWAuthenticate": z.boolean().nullish(),
});

const JwtClaimChecksCreate: z.ZodType = z.object({
  "allowedGroups": z.array(z.string()).nullish(),
  "allowedClientApplications": z.array(z.string()).nullish(),
});

const AllowedPrincipalsCreate: z.ZodType = z.object({
  "groups": z.array(z.string()).nullish(),
  "identities": z.array(z.string()).nullish(),
});

const DefaultAuthorizationPolicyCreate: z.ZodType = z.object({
  "allowedPrincipals": AllowedPrincipalsCreate.nullish(),
  "allowedApplications": z.array(z.string()).nullish(),
});

const AzureActiveDirectoryValidationCreate: z.ZodType = z.object({
  "jwtClaimChecks": JwtClaimChecksCreate.nullish(),
  "allowedAudiences": z.array(z.string()).nullish(),
  "defaultAuthorizationPolicy": DefaultAuthorizationPolicyCreate.nullish(),
});

const AzureActiveDirectoryCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": AzureActiveDirectoryRegistrationCreate.nullish(),
  "login": AzureActiveDirectoryLoginCreate.nullish(),
  "validation": AzureActiveDirectoryValidationCreate.nullish(),
  "isAutoProvisioned": z.boolean().nullish(),
});

const AppRegistrationCreate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "appSecretSettingName": z.string().nullish(),
});

const LoginScopesCreate: z.ZodType = z.object({
  "scopes": z.array(z.string()).nullish(),
});

const FacebookCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": AppRegistrationCreate.nullish(),
  "graphApiVersion": z.string().nullish(),
  "login": LoginScopesCreate.nullish(),
});

const ClientRegistrationCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecretSettingName": z.string().nullish(),
});

const GitHubCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": ClientRegistrationCreate.nullish(),
  "login": LoginScopesCreate.nullish(),
});

const AllowedAudiencesValidationCreate: z.ZodType = z.object({
  "allowedAudiences": z.array(z.string()).nullish(),
});

const GoogleCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": ClientRegistrationCreate.nullish(),
  "login": LoginScopesCreate.nullish(),
  "validation": AllowedAudiencesValidationCreate.nullish(),
});

const TwitterRegistrationCreate: z.ZodType = z.object({
  "consumerKey": z.string().nullish(),
  "consumerSecretSettingName": z.string().nullish(),
});

const TwitterCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": TwitterRegistrationCreate.nullish(),
});

const AppleRegistrationCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecretSettingName": z.string().nullish(),
});

const AppleCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": AppleRegistrationCreate.nullish(),
  "login": LoginScopesCreate.nullish(),
});

const AzureStaticWebAppsRegistrationCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
});

const AzureStaticWebAppsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": AzureStaticWebAppsRegistrationCreate.nullish(),
});

const OpenIdConnectClientCredentialCreate: z.ZodType = z.object({
  "method": z.literal("ClientSecretPost").nullish(),
  "clientSecretSettingName": z.string().nullish(),
});

const OpenIdConnectConfigCreate: z.ZodType = z.object({
  "authorizationEndpoint": z.string().nullish(),
  "tokenEndpoint": z.string().nullish(),
  "issuer": z.string().nullish(),
  "certificationUri": z.string().nullish(),
  "wellKnownOpenIdConfiguration": z.string().nullish(),
});

const OpenIdConnectRegistrationCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientCredential": OpenIdConnectClientCredentialCreate.nullish(),
  "openIdConnectConfiguration": OpenIdConnectConfigCreate.nullish(),
});

const OpenIdConnectLoginCreate: z.ZodType = z.object({
  "nameClaimType": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const CustomOpenIdConnectProviderCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "registration": OpenIdConnectRegistrationCreate.nullish(),
  "login": OpenIdConnectLoginCreate.nullish(),
});

const IdentityProvidersCreate: z.ZodType = z.object({
  "azureActiveDirectory": AzureActiveDirectoryCreate.nullish(),
  "facebook": FacebookCreate.nullish(),
  "gitHub": GitHubCreate.nullish(),
  "google": GoogleCreate.nullish(),
  "twitter": TwitterCreate.nullish(),
  "apple": AppleCreate.nullish(),
  "azureStaticWebApps": AzureStaticWebAppsCreate.nullish(),
  "customOpenIdConnectProviders": z.record(
    z.string(),
    CustomOpenIdConnectProviderCreate.nullable(),
  ).nullish(),
});

const LoginRoutesCreate: z.ZodType = z.object({
  "logoutEndpoint": z.string().nullish(),
});

const BlobStorageTokenStoreCreate: z.ZodType = z.object({
  "sasUrlSettingName": z.string().nullish(),
  "blobContainerUri": z.string().nullish(),
  "clientId": z.string().nullish(),
  "managedIdentityResourceId": z.string().nullish(),
});

const TokenStoreCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "tokenRefreshExtensionHours": z.number().nullish(),
  "azureBlobStorage": BlobStorageTokenStoreCreate.nullish(),
});

const CookieExpirationCreate: z.ZodType = z.object({
  "convention": z.string().nullish(),
  "timeToExpiration": z.string().nullish(),
});

const NonceCreate: z.ZodType = z.object({
  "validateNonce": z.boolean().nullish(),
  "nonceExpirationInterval": z.string().nullish(),
});

const LoginCreate: z.ZodType = z.object({
  "routes": LoginRoutesCreate.nullish(),
  "tokenStore": TokenStoreCreate.nullish(),
  "preserveUrlFragmentsForLogins": z.boolean().nullish(),
  "allowedExternalRedirectUrls": z.array(z.string()).nullish(),
  "cookieExpiration": CookieExpirationCreate.nullish(),
  "nonce": NonceCreate.nullish(),
});

const HttpSettingsRoutesCreate: z.ZodType = z.object({
  "apiPrefix": z.string().nullish(),
});

const ForwardProxyCreate: z.ZodType = z.object({
  "convention": z.string().nullish(),
  "customHostHeaderName": z.string().nullish(),
  "customProtoHeaderName": z.string().nullish(),
});

const HttpSettingsCreate: z.ZodType = z.object({
  "requireHttps": z.boolean().nullish(),
  "routes": HttpSettingsRoutesCreate.nullish(),
  "forwardProxy": ForwardProxyCreate.nullish(),
});

const EncryptionSettingsCreate: z.ZodType = z.object({
  "containerAppAuthEncryptionSecretName": z.string().nullish(),
  "containerAppAuthSigningSecretName": z.string().nullish(),
});

const AuthConfigPropertiesCreate: z.ZodType = z.object({
  "platform": AuthPlatformCreate.nullish(),
  "globalValidation": GlobalValidationCreate.nullish(),
  "identityProviders": IdentityProvidersCreate.nullish(),
  "login": LoginCreate.nullish(),
  "httpSettings": HttpSettingsCreate.nullish(),
  "encryptionSettings": EncryptionSettingsCreate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const AuthPlatform = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>true</code> if the Authentication / Authorization feature is enabled for the current app; otherwise, <code>false</code>.",
  ).nullish(),
  "runtimeVersion": z.string().describe(
    "The RuntimeVersion of the Authentication / Authorization feature in use for the current app.\nThe setting in this value can control the behavior of certain features in the Authentication / Authorization module.",
  ).nullish(),
});

const GlobalValidation = z.looseObject({
  "unauthenticatedClientAction": z.string().describe(
    "The action to take when an unauthenticated client attempts to access the app.",
  ).nullish(),
  "redirectToProvider": z.string().describe(
    'The default authentication provider to use when multiple providers are configured.\nThis setting is only needed if multiple providers are configured and the unauthenticated client\naction is set to "RedirectToLoginPage".',
  ).nullish(),
  "excludedPaths": z.array(z.string()).describe(
    "The paths for which unauthenticated flow would not be redirected to the login page.",
  ).nullish(),
});

const AzureActiveDirectoryRegistration = z.looseObject({
  "openIdIssuer": z.string().describe(
    "The OpenID Connect Issuer URI that represents the entity which issues access tokens for this application.\nWhen using Azure Active Directory, this value is the URI of the directory tenant, e.g. https://login.microsoftonline.com/v2.0/{tenant-guid}/.\nThis URI is a case-sensitive identifier for the token issuer.\nMore information on OpenID Connect Discovery: http://openid.net/specs/openid-connect-discovery-1_0.html",
  ).nullish(),
  "clientId": z.string().describe(
    "The Client ID of this relying party application, known as the client_id.\nThis setting is required for enabling OpenID Connection authentication with Azure Active Directory or\nother 3rd party OpenID Connect providers.\nMore information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html",
  ).nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret of the relying party application.",
  ).nullish(),
  "clientSecretCertificateThumbprint": z.string().describe(
    "An alternative to the client secret, that is the thumbprint of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret. It is also optional.",
  ).nullish(),
  "clientSecretCertificateSubjectAlternativeName": z.string().describe(
    "An alternative to the client secret thumbprint, that is the subject alternative name of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret Certificate Thumbprint. It is also optional.",
  ).nullish(),
  "clientSecretCertificateIssuer": z.string().describe(
    "An alternative to the client secret thumbprint, that is the issuer of a certificate used for signing purposes. This property acts as\na replacement for the Client Secret Certificate Thumbprint. It is also optional.",
  ).nullish(),
});

const AzureActiveDirectoryLogin = z.looseObject({
  "loginParameters": z.array(z.string()).describe(
    'Login parameters to send to the OpenID Connect authorization endpoint when\na user logs in. Each parameter must be in the form "key=value".',
  ).nullish(),
  "disableWWWAuthenticate": z.boolean().describe(
    "<code>true</code> if the www-authenticate provider should be omitted from the request; otherwise, <code>false</code>.",
  ).nullish(),
});

const JwtClaimChecks = z.looseObject({
  "allowedGroups": z.array(z.string()).describe(
    "The list of the allowed groups.",
  ).nullish(),
  "allowedClientApplications": z.array(z.string()).describe(
    "The list of the allowed client applications.",
  ).nullish(),
});

const AllowedPrincipals = z.looseObject({
  "groups": z.array(z.string()).describe("The list of the allowed groups.")
    .nullish(),
  "identities": z.array(z.string()).describe(
    "The list of the allowed identities.",
  ).nullish(),
});

const DefaultAuthorizationPolicy = z.looseObject({
  "allowedPrincipals": AllowedPrincipals.describe(
    "The configuration settings of the Azure Active Directory allowed principals.",
  ).nullish(),
  "allowedApplications": z.array(z.string()).describe(
    "The configuration settings of the Azure Active Directory allowed applications.",
  ).nullish(),
});

const AzureActiveDirectoryValidation = z.looseObject({
  "jwtClaimChecks": JwtClaimChecks.describe(
    "The configuration settings of the checks that should be made while validating the JWT Claims.",
  ).nullish(),
  "allowedAudiences": z.array(z.string()).describe(
    "The list of audiences that can make successful authentication/authorization requests.",
  ).nullish(),
  "defaultAuthorizationPolicy": DefaultAuthorizationPolicy.describe(
    "The configuration settings of the default authorization policy.",
  ).nullish(),
});

const AzureActiveDirectory = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Azure Active Directory provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AzureActiveDirectoryRegistration.describe(
    "The configuration settings of the Azure Active Directory app registration.",
  ).nullish(),
  "login": AzureActiveDirectoryLogin.describe(
    "The configuration settings of the Azure Active Directory login flow.",
  ).nullish(),
  "validation": AzureActiveDirectoryValidation.describe(
    "The configuration settings of the Azure Active Directory token validation flow.",
  ).nullish(),
  "isAutoProvisioned": z.boolean().describe(
    "Gets a value indicating whether the Azure AD configuration was auto-provisioned using 1st party tooling.\nThis is an internal flag primarily intended to support the Azure Management Portal. Users should not\nread or write to this property.",
  ).nullish(),
});

const AppRegistration = z.looseObject({
  "appId": z.string().describe("The App ID of the app used for login.")
    .nullish(),
  "appSecretSettingName": z.string().describe(
    "The app setting name that contains the app secret.",
  ).nullish(),
});

const LoginScopes = z.looseObject({
  "scopes": z.array(z.string()).describe(
    "A list of the scopes that should be requested while authenticating.",
  ).nullish(),
});

const Facebook = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Facebook provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AppRegistration.describe(
    "The configuration settings of the app registration for the Facebook provider.",
  ).nullish(),
  "graphApiVersion": z.string().describe(
    "The version of the Facebook api to be used while logging in.",
  ).nullish(),
  "login": LoginScopes.describe("The configuration settings of the login flow.")
    .nullish(),
});

const ClientRegistration = z.looseObject({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret.",
  ).nullish(),
});

const GitHub = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the GitHub provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": ClientRegistration.describe(
    "The configuration settings of the app registration for the GitHub provider.",
  ).nullish(),
  "login": LoginScopes.describe("The configuration settings of the login flow.")
    .nullish(),
});

const AllowedAudiencesValidation = z.looseObject({
  "allowedAudiences": z.array(z.string()).describe(
    "The configuration settings of the allowed list of audiences from which to validate the JWT token.",
  ).nullish(),
});

const Google = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Google provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": ClientRegistration.describe(
    "The configuration settings of the app registration for the Google provider.",
  ).nullish(),
  "login": LoginScopes.describe("The configuration settings of the login flow.")
    .nullish(),
  "validation": AllowedAudiencesValidation.describe(
    "The configuration settings of the Azure Active Directory token validation flow.",
  ).nullish(),
});

const TwitterRegistration = z.looseObject({
  "consumerKey": z.string().describe(
    "The OAuth 1.0a consumer key of the Twitter application used for sign-in.\nThis setting is required for enabling Twitter Sign-In.\nTwitter Sign-In documentation: https://dev.twitter.com/web/sign-in",
  ).nullish(),
  "consumerSecretSettingName": z.string().describe(
    "The app setting name that contains the OAuth 1.0a consumer secret of the Twitter\napplication used for sign-in.",
  ).nullish(),
});

const Twitter = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Twitter provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": TwitterRegistration.describe(
    "The configuration settings of the app registration for the Twitter provider.",
  ).nullish(),
});

const AppleRegistration = z.looseObject({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting name that contains the client secret.",
  ).nullish(),
});

const Apple = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Apple provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AppleRegistration.describe(
    "The configuration settings of the Apple registration.",
  ).nullish(),
  "login": LoginScopes.describe("The configuration settings of the login flow.")
    .nullish(),
});

const AzureStaticWebAppsRegistration = z.looseObject({
  "clientId": z.string().describe("The Client ID of the app used for login.")
    .nullish(),
});

const AzureStaticWebApps = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the Azure Static Web Apps provider should not be enabled despite the set registration; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": AzureStaticWebAppsRegistration.describe(
    "The configuration settings of the Azure Static Web Apps registration.",
  ).nullish(),
});

const OpenIdConnectClientCredential = z.looseObject({
  "method": z.literal("ClientSecretPost").describe(
    "The method that should be used to authenticate the user.",
  ).nullish(),
  "clientSecretSettingName": z.string().describe(
    "The app setting that contains the client secret for the custom Open ID Connect provider.",
  ).nullish(),
});

const OpenIdConnectConfig = z.looseObject({
  "authorizationEndpoint": z.string().describe(
    "The endpoint to be used to make an authorization request.",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "The endpoint to be used to request a token.",
  ).nullish(),
  "issuer": z.string().describe("The endpoint that issues the token.")
    .nullish(),
  "certificationUri": z.string().describe(
    "The endpoint that provides the keys necessary to validate the token.",
  ).nullish(),
  "wellKnownOpenIdConfiguration": z.string().describe(
    "The endpoint that contains all the configuration endpoints for the provider.",
  ).nullish(),
});

const OpenIdConnectRegistration = z.looseObject({
  "clientId": z.string().describe(
    "The client id of the custom Open ID Connect provider.",
  ).nullish(),
  "clientCredential": OpenIdConnectClientCredential.describe(
    "The authentication credentials of the custom Open ID Connect provider.",
  ).nullish(),
  "openIdConnectConfiguration": OpenIdConnectConfig.describe(
    "The configuration settings of the endpoints used for the custom Open ID Connect provider.",
  ).nullish(),
});

const OpenIdConnectLogin = z.looseObject({
  "nameClaimType": z.string().describe(
    "The name of the claim that contains the users name.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "A list of the scopes that should be requested while authenticating.",
  ).nullish(),
});

const CustomOpenIdConnectProvider = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>false</code> if the custom Open ID provider provider should not be enabled; otherwise, <code>true</code>.",
  ).nullish(),
  "registration": OpenIdConnectRegistration.describe(
    "The configuration settings of the app registration for the custom Open ID Connect provider.",
  ).nullish(),
  "login": OpenIdConnectLogin.describe(
    "The configuration settings of the login flow of the custom Open ID Connect provider.",
  ).nullish(),
});

const IdentityProviders = z.looseObject({
  "azureActiveDirectory": AzureActiveDirectory.describe(
    "The configuration settings of the Azure Active directory provider.",
  ).nullish(),
  "facebook": Facebook.describe(
    "The configuration settings of the Facebook provider.",
  ).nullish(),
  "gitHub": GitHub.describe(
    "The configuration settings of the GitHub provider.",
  ).nullish(),
  "google": Google.describe(
    "The configuration settings of the Google provider.",
  ).nullish(),
  "twitter": Twitter.describe(
    "The configuration settings of the Twitter provider.",
  ).nullish(),
  "apple": Apple.describe("The configuration settings of the Apple provider.")
    .nullish(),
  "azureStaticWebApps": AzureStaticWebApps.describe(
    "The configuration settings of the Azure Static Web Apps provider.",
  ).nullish(),
  "customOpenIdConnectProviders": z.record(
    z.string(),
    CustomOpenIdConnectProvider.nullable(),
  ).describe(
    "The map of the name of the alias of each custom Open ID Connect provider to the\nconfiguration settings of the custom Open ID Connect provider.",
  ).nullish(),
});

const LoginRoutes = z.looseObject({
  "logoutEndpoint": z.string().describe(
    "The endpoint at which a logout request should be made.",
  ).nullish(),
});

const BlobStorageTokenStore = z.looseObject({
  "sasUrlSettingName": z.string().describe(
    "The name of the app secrets containing the SAS URL of the blob storage containing the tokens.",
  ).nullish(),
  "blobContainerUri": z.string().describe(
    "The URI of the blob storage containing the tokens. Should not be used along with sasUrlSettingName.",
  ).nullish(),
  "clientId": z.string().describe(
    "The Client ID of a User-Assigned Managed Identity. Should not be used along with managedIdentityResourceId.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "The Resource ID of a User-Assigned Managed Identity. Should not be used along with clientId.",
  ).nullish(),
});

const TokenStore = z.looseObject({
  "enabled": z.boolean().describe(
    "<code>true</code> to durably store platform-specific security tokens that are obtained during login flows; otherwise, <code>false</code>.\nThe default is <code>false</code>.",
  ).nullish(),
  "tokenRefreshExtensionHours": z.number().describe(
    "The number of hours after session token expiration that a session token can be used to\ncall the token refresh API. The default is 72 hours.",
  ).nullish(),
  "azureBlobStorage": BlobStorageTokenStore.describe(
    "The configuration settings of the storage of the tokens if blob storage is used.",
  ).nullish(),
});

const CookieExpiration = z.looseObject({
  "convention": z.string().describe(
    "The convention used when determining the session cookie's expiration.",
  ).nullish(),
  "timeToExpiration": z.string().describe(
    "The time after the request is made when the session cookie should expire.",
  ).nullish(),
});

const Nonce = z.looseObject({
  "validateNonce": z.boolean().describe(
    "<code>false</code> if the nonce should not be validated while completing the login flow; otherwise, <code>true</code>.",
  ).nullish(),
  "nonceExpirationInterval": z.string().describe(
    "The time after the request is made when the nonce should expire.",
  ).nullish(),
});

const Login = z.looseObject({
  "routes": LoginRoutes.describe(
    "The routes that specify the endpoints used for login and logout requests.",
  ).nullish(),
  "tokenStore": TokenStore.describe(
    "The configuration settings of the token store.",
  ).nullish(),
  "preserveUrlFragmentsForLogins": z.boolean().describe(
    "<code>true</code> if the fragments from the request are preserved after the login request is made; otherwise, <code>false</code>.",
  ).nullish(),
  "allowedExternalRedirectUrls": z.array(z.string()).describe(
    "External URLs that can be redirected to as part of logging in or logging out of the app. Note that the query string part of the URL is ignored.\nThis is an advanced setting typically only needed by Windows Store application backends.\nNote that URLs within the current domain are always implicitly allowed.",
  ).nullish(),
  "cookieExpiration": CookieExpiration.describe(
    "The configuration settings of the session cookie's expiration.",
  ).nullish(),
  "nonce": Nonce.describe(
    "The configuration settings of the nonce used in the login flow.",
  ).nullish(),
});

const HttpSettingsRoutes = z.looseObject({
  "apiPrefix": z.string().describe(
    "The prefix that should precede all the authentication/authorization paths.",
  ).nullish(),
});

const ForwardProxy = z.looseObject({
  "convention": z.string().describe(
    "The convention used to determine the url of the request made.",
  ).nullish(),
  "customHostHeaderName": z.string().describe(
    "The name of the header containing the host of the request.",
  ).nullish(),
  "customProtoHeaderName": z.string().describe(
    "The name of the header containing the scheme of the request.",
  ).nullish(),
});

const HttpSettings = z.looseObject({
  "requireHttps": z.boolean().describe(
    "<code>false</code> if the authentication/authorization responses not having the HTTPS scheme are permissible; otherwise, <code>true</code>.",
  ).nullish(),
  "routes": HttpSettingsRoutes.describe(
    "The configuration settings of the paths HTTP requests.",
  ).nullish(),
  "forwardProxy": ForwardProxy.describe(
    "The configuration settings of a forward proxy used to make the requests.",
  ).nullish(),
});

const EncryptionSettings = z.looseObject({
  "containerAppAuthEncryptionSecretName": z.string().describe(
    "The secret name which is referenced for EncryptionKey.",
  ).nullish(),
  "containerAppAuthSigningSecretName": z.string().describe(
    "The secret name which is referenced for SigningKey.",
  ).nullish(),
});

const AuthConfigProperties = z.looseObject({
  "platform": AuthPlatform.describe(
    "The configuration settings of the platform of ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "globalValidation": GlobalValidation.describe(
    "The configuration settings that determines the validation flow of users using  Service Authentication/Authorization.",
  ).nullish(),
  "identityProviders": IdentityProviders.describe(
    "The configuration settings of each of the identity providers used to configure ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "login": Login.describe(
    "The configuration settings of the login flow of users using ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "httpSettings": HttpSettings.describe(
    "The configuration settings of the HTTP requests for authentication and authorization requests made against ContainerApp Service Authentication/Authorization.",
  ).nullish(),
  "encryptionSettings": EncryptionSettings.describe(
    "The configuration settings of the secrets references of encryption key and signing key for ContainerApp Service Authentication/Authorization.",
  ).nullish(),
});

const AuthConfig = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Container App AuthConfig.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AuthConfigProperties.describe(
    "AuthConfig resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AuthConfigPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
  "name": z.string().describe(
    "Name of the container-app-auth-config (path parameter authConfigName).",
  ).optional(),
  "properties": AuthConfigPropertiesInput.describe(
    "AuthConfig resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/containerApps/authConfigs. Registered at `@swamp/azure/app/container-app-auth-config`. */
export const model = {
  type: "@swamp/azure/app/container-app-auth-config",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.App/containerApps/authConfigs as last read from Azure",
      schema: AuthConfig,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A container-app-auth-config found by list, named from its ARM ID",
      schema: AuthConfig,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-app-auth-config, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get a AuthConfig of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-auth-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Container App AuthConfig.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app-auth-config resources; each is stored as an item named from its ARM ID. Operations: listByContainerApp.",
      arguments: z.object({
        listOperation: z.enum(["listByContainerApp"]).default(
          "listByContainerApp",
        )
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
