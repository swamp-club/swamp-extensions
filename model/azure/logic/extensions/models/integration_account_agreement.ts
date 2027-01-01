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

// Auto-generated extension model for @swamp/azure/logic/integration-account-agreement
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/agreements.
 *
 * Gets an integration account agreement.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements/{agreementName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements/{agreementName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements/{agreementName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "listContentCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements/{agreementName}/listContentCallbackUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "notAfter",
        "wire": "notAfter",
      },
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationAccounts/agreements",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/agreements/{agreementName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "agreementName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-06-01",
        null,
      ],
      [
        "tags",
        "2016-06-01",
        null,
      ],
      [
        "properties",
        "2016-06-01",
        null,
      ],
      [
        "properties.metadata",
        "2016-06-01",
        null,
      ],
      [
        "properties.agreementType",
        "2016-06-01",
        null,
      ],
      [
        "properties.hostPartner",
        "2016-06-01",
        null,
      ],
      [
        "properties.guestPartner",
        "2016-06-01",
        null,
      ],
      [
        "properties.hostIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.hostIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.hostIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.guestIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.guestIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.guestIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.messageConnectionSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.messageConnectionSettings.ignoreCertificateNameMismatch",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.messageConnectionSettings.supportHttpStatusCodeContinue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.messageConnectionSettings.keepHttpConnectionAlive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.messageConnectionSettings.unfoldHttpHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.acknowledgementConnectionSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.acknowledgementConnectionSettings.ignoreCertificateNameMismatch",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.acknowledgementConnectionSettings.supportHttpStatusCodeContinue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.acknowledgementConnectionSettings.keepHttpConnectionAlive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.acknowledgementConnectionSettings.unfoldHttpHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.needMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.signMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.sendMDNAsynchronously",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.receiptDeliveryUrl",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.dispositionNotificationTo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.signOutboundMDNIfOptional",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.mdnText",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.sendInboundMDNToMessageBox",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.mdnSettings.micHashingAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.overrideGroupSigningCertificate",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.signingCertificateName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.encryptionCertificateName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForInboundEncodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForInboundDecodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForOutboundMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForOutboundEncodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForOutboundDecodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.enableNRRForInboundMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.securitySettings.sha2AlgorithmFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.overrideMessageProperties",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.encryptMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.signMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.compressMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.checkDuplicateMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.interchangeDuplicatesValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.checkCertificateRevocationListOnSend",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.checkCertificateRevocationListOnReceive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.encryptionAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.validationSettings.signingAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings.messageContentType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings.transmitFileNameInMimeHeader",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings.fileNameTemplate",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings.suspendMessageOnFileNameGenerationError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.envelopeSettings.autogenerateFileName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.errorSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.errorSettings.suspendDuplicateMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.receiveAgreement.protocolSettings.errorSettings.resendIfMDNNotReceived",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.messageConnectionSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.messageConnectionSettings.ignoreCertificateNameMismatch",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.messageConnectionSettings.supportHttpStatusCodeContinue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.messageConnectionSettings.keepHttpConnectionAlive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.messageConnectionSettings.unfoldHttpHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.acknowledgementConnectionSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.acknowledgementConnectionSettings.ignoreCertificateNameMismatch",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.acknowledgementConnectionSettings.supportHttpStatusCodeContinue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.acknowledgementConnectionSettings.keepHttpConnectionAlive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.acknowledgementConnectionSettings.unfoldHttpHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.needMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.signMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.sendMDNAsynchronously",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.receiptDeliveryUrl",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.dispositionNotificationTo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.signOutboundMDNIfOptional",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.mdnText",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.sendInboundMDNToMessageBox",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.mdnSettings.micHashingAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.overrideGroupSigningCertificate",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.signingCertificateName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.encryptionCertificateName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForInboundEncodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForInboundDecodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForOutboundMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForOutboundEncodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForOutboundDecodedMessages",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.enableNRRForInboundMDN",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.securitySettings.sha2AlgorithmFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.overrideMessageProperties",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.encryptMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.signMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.compressMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.checkDuplicateMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.interchangeDuplicatesValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.checkCertificateRevocationListOnSend",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.checkCertificateRevocationListOnReceive",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.encryptionAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.validationSettings.signingAlgorithm",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings.messageContentType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings.transmitFileNameInMimeHeader",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings.fileNameTemplate",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings.suspendMessageOnFileNameGenerationError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.envelopeSettings.autogenerateFileName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.errorSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.errorSettings.suspendDuplicateMessage",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.aS2.sendAgreement.protocolSettings.errorSettings.resendIfMDNNotReceived",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.checkDuplicateInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.interchangeControlNumberValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.checkDuplicateGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.checkDuplicateTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationSettings.trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.replaceSeparatorsInPayload",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.replaceCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.characterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.framingSettings.segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.controlStandardsId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.useControlStandardsIdAsRepetitionCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.controlVersionNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.rolloverInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.enableDefaultGroupHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.rolloverGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupHeaderAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupHeaderVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.rolloverTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.overwriteExistingTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupHeaderDateFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.groupHeaderTimeFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeSettings.usageIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.needTechnicalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.batchTechnicalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.needFunctionalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.functionalAcknowledgementVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.batchFunctionalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.needImplementationAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.implementationAcknowledgementVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.batchImplementationAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.needLoopForValidMessages",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.sendSynchronousAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.acknowledgementSettings.rolloverAcknowledgementControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.messageFilter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.messageFilter.messageFilterType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.securitySettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.securitySettings.authorizationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.securitySettings.authorizationValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.securitySettings.securityQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.securitySettings.passwordValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.maskSecurityInfo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.convertImpliedDecimal",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.preserveInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.suspendInterchangeOnError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.createEmptyXmlTagsForTrailingSeparators",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.processingSettings.useDotAsDecimalSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].responsibleAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].headerVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].functionalIdentifierCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].dateFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.envelopeOverrides[].timeFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.validationOverrides[].trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.messageFilterList",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.messageFilterList[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.schemaReferences",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.schemaReferences[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.schemaReferences[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.schemaReferences[].schemaVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.schemaReferences[].schemaName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].replaceCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].replaceSeparatorsInPayload",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.receiveAgreement.protocolSettings.x12DelimiterOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.checkDuplicateInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.interchangeControlNumberValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.checkDuplicateGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.checkDuplicateTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationSettings.trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.replaceSeparatorsInPayload",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.replaceCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.characterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.framingSettings.segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.controlStandardsId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.useControlStandardsIdAsRepetitionCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.controlVersionNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.rolloverInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.enableDefaultGroupHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.rolloverGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupHeaderAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupHeaderVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.rolloverTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.overwriteExistingTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupHeaderDateFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.groupHeaderTimeFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeSettings.usageIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.needTechnicalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.batchTechnicalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.needFunctionalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.functionalAcknowledgementVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.batchFunctionalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.needImplementationAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.implementationAcknowledgementVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.batchImplementationAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.needLoopForValidMessages",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.sendSynchronousAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.acknowledgementSettings.rolloverAcknowledgementControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.messageFilter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.messageFilter.messageFilterType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.securitySettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.securitySettings.authorizationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.securitySettings.authorizationValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.securitySettings.securityQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.securitySettings.passwordValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.maskSecurityInfo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.convertImpliedDecimal",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.preserveInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.suspendInterchangeOnError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.createEmptyXmlTagsForTrailingSeparators",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.processingSettings.useDotAsDecimalSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].responsibleAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].headerVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].functionalIdentifierCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].dateFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.envelopeOverrides[].timeFormat",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.validationOverrides[].trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.messageFilterList",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.messageFilterList[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.schemaReferences",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.schemaReferences[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.schemaReferences[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.schemaReferences[].schemaVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.schemaReferences[].schemaName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].replaceCharacter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].replaceSeparatorsInPayload",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.x12.sendAgreement.protocolSettings.x12DelimiterOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.checkDuplicateInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.interchangeControlNumberValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.checkDuplicateGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.checkDuplicateTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationSettings.trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.serviceCodeListDirectoryVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.characterEncoding",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.releaseIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.repetitionSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.characterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.decimalPointIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.framingSettings.segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.communicationAgreementId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.applyDelimiterStringAdvice",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.createGroupingSegments",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.enableDefaultGroupHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.recipientReferencePasswordValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.recipientReferencePasswordQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.applicationReferenceId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.processingPriorityCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.rolloverInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.interchangeControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.senderReverseRoutingAddress",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.receiverReverseRoutingAddress",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupControllingAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupMessageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupMessageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.rolloverGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupApplicationReceiverQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupApplicationReceiverId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupApplicationSenderQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupApplicationSenderId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.groupApplicationPassword",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.overwriteExistingTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.rolloverTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.isTestInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.senderInternalIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.senderInternalSubIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.receiverInternalIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeSettings.receiverInternalSubIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.needTechnicalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.batchTechnicalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.needFunctionalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.batchFunctionalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.needLoopForValidMessages",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.sendSynchronousAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.acknowledgementSettings.rolloverAcknowledgementControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.messageFilter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.messageFilter.messageFilterType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings.maskSecurityInfo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings.preserveInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings.suspendInterchangeOnError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings.createEmptyXmlTagsForTrailingSeparators",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.processingSettings.useDotAsDecimalSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].messageAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].senderApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].receiverApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].controllingAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].groupHeaderMessageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].groupHeaderMessageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].associationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.envelopeOverrides[].applicationPassword",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.messageFilterList",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.messageFilterList[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].senderApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].associationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.schemaReferences[].schemaName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].enforceCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.validationOverrides[].trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].repetitionSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].decimalPointIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].releaseIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].messageAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.receiveAgreement.protocolSettings.edifactDelimiterOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.senderBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.senderBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.senderBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.receiverBusinessIdentity",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.receiverBusinessIdentity.qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.receiverBusinessIdentity.value",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.validateCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.checkDuplicateInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.interchangeControlNumberValidityDays",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.checkDuplicateGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.checkDuplicateTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationSettings.trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.serviceCodeListDirectoryVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.characterEncoding",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.protocolVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.releaseIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.repetitionSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.characterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.decimalPointIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.framingSettings.segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.communicationAgreementId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.applyDelimiterStringAdvice",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.createGroupingSegments",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.enableDefaultGroupHeaders",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.recipientReferencePasswordValue",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.recipientReferencePasswordQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.applicationReferenceId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.processingPriorityCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.rolloverInterchangeControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.interchangeControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.senderReverseRoutingAddress",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.receiverReverseRoutingAddress",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupControllingAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupMessageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupMessageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.rolloverGroupControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupApplicationReceiverQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupApplicationReceiverId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupApplicationSenderQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupApplicationSenderId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.groupApplicationPassword",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.overwriteExistingTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.transactionSetControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.rolloverTransactionSetControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.isTestInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.senderInternalIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.senderInternalSubIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.receiverInternalIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeSettings.receiverInternalSubIdentification",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.needTechnicalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.batchTechnicalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.needFunctionalAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.batchFunctionalAcknowledgements",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.needLoopForValidMessages",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.sendSynchronousAcknowledgement",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberPrefix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberLowerBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.acknowledgementControlNumberUpperBound",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.acknowledgementSettings.rolloverAcknowledgementControlNumber",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.messageFilter",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.messageFilter.messageFilterType",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings.maskSecurityInfo",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings.preserveInterchange",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings.suspendInterchangeOnError",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings.createEmptyXmlTagsForTrailingSeparators",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.processingSettings.useDotAsDecimalSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].messageAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].functionalGroupId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].senderApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].receiverApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].receiverApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].controllingAgencyCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].groupHeaderMessageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].groupHeaderMessageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].associationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.envelopeOverrides[].applicationPassword",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.messageFilterList",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.messageFilterList[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].senderApplicationId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].senderApplicationQualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].associationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.schemaReferences[].schemaName",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].enforceCharacterSet",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].validateEDITypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].validateXSDTypes",
        "2019-05-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].allowLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].trailingSeparatorPolicy",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.validationOverrides[].trimLeadingAndTrailingSpacesAndZeroes",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].messageId",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].messageVersion",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].messageRelease",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].dataElementSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].componentSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].segmentTerminator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].repetitionSeparator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].segmentTerminatorSuffix",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].decimalPointIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].releaseIndicator",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].messageAssociationAssignedCode",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.edifact.sendAgreement.protocolSettings.edifactDelimiterOverrides[].targetNamespace",
        "2016-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BusinessIdentityInput = z.object({
  "qualifier": z.string().describe(
    "The business identity qualifier e.g. as2identity, ZZ, ZZZ, 31, 32",
  ),
  "value": z.string().describe("The user defined business identity value."),
});

const AS2MessageConnectionSettingsInput = z.object({
  "ignoreCertificateNameMismatch": z.boolean().describe(
    "The value indicating whether to ignore mismatch in certificate name.",
  ),
  "supportHttpStatusCodeContinue": z.boolean().describe(
    "The value indicating whether to support HTTP status code 'CONTINUE'.",
  ),
  "keepHttpConnectionAlive": z.boolean().describe(
    "The value indicating whether to keep the connection alive.",
  ),
  "unfoldHttpHeaders": z.boolean().describe(
    "The value indicating whether to unfold the HTTP headers.",
  ),
});

const AS2AcknowledgementConnectionSettingsInput = z.object({
  "ignoreCertificateNameMismatch": z.boolean().describe(
    "Indicates whether to ignore mismatch in certificate name.",
  ),
  "supportHttpStatusCodeContinue": z.boolean().describe(
    "Indicates whether to support HTTP status code 'CONTINUE'.",
  ),
  "keepHttpConnectionAlive": z.boolean().describe(
    "Indicates whether to keep the connection alive.",
  ),
  "unfoldHttpHeaders": z.boolean().describe(
    "Indicates whether to unfold the HTTP headers.",
  ),
});

const AS2MdnSettingsInput = z.object({
  "needMDN": z.boolean().describe(
    "The value indicating whether to send or request a MDN.",
  ),
  "signMDN": z.boolean().describe(
    "The value indicating whether the MDN needs to be signed or not.",
  ),
  "sendMDNAsynchronously": z.boolean().describe(
    "The value indicating whether to send the asynchronous MDN.",
  ),
  "receiptDeliveryUrl": z.string().describe("The receipt delivery URL.")
    .nullish(),
  "dispositionNotificationTo": z.string().describe(
    "The disposition notification to header value.",
  ).nullish(),
  "signOutboundMDNIfOptional": z.boolean().describe(
    "The value indicating whether to sign the outbound MDN if optional.",
  ),
  "mdnText": z.string().describe("The MDN text.").nullish(),
  "sendInboundMDNToMessageBox": z.boolean().describe(
    "The value indicating whether to send inbound MDN to message box.",
  ),
  "micHashingAlgorithm": z.string().describe(
    "The signing or hashing algorithm. Known values: NotSpecified, None, MD5, SHA1, SHA2256, SHA2384, SHA2512.",
  ),
});

const AS2SecuritySettingsInput = z.object({
  "overrideGroupSigningCertificate": z.boolean().describe(
    "The value indicating whether to send or request a MDN.",
  ),
  "signingCertificateName": z.string().describe(
    "The name of the signing certificate.",
  ).nullish(),
  "encryptionCertificateName": z.string().describe(
    "The name of the encryption certificate.",
  ).nullish(),
  "enableNRRForInboundEncodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound encoded messages.",
  ),
  "enableNRRForInboundDecodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound decoded messages.",
  ),
  "enableNRRForOutboundMDN": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound MDN.",
  ),
  "enableNRRForOutboundEncodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound encoded messages.",
  ),
  "enableNRRForOutboundDecodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound decoded messages.",
  ),
  "enableNRRForInboundMDN": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound MDN.",
  ),
  "sha2AlgorithmFormat": z.string().describe(
    "The Sha2 algorithm format. Valid values are Sha2, ShaHashSize, ShaHyphenHashSize, Sha2UnderscoreHashSize.",
  ).nullish(),
});

const AS2ValidationSettingsInput = z.object({
  "overrideMessageProperties": z.boolean().describe(
    "The value indicating whether to override incoming message properties with those in agreement.",
  ),
  "encryptMessage": z.boolean().describe(
    "The value indicating whether the message has to be encrypted.",
  ),
  "signMessage": z.boolean().describe(
    "The value indicating whether the message has to be signed.",
  ),
  "compressMessage": z.boolean().describe(
    "The value indicating whether the message has to be compressed.",
  ),
  "checkDuplicateMessage": z.boolean().describe(
    "The value indicating whether to check for duplicate message.",
  ),
  "interchangeDuplicatesValidityDays": z.number().int().describe(
    "The number of days to look back for duplicate interchange.",
  ),
  "checkCertificateRevocationListOnSend": z.boolean().describe(
    "The value indicating whether to check for certificate revocation list on send.",
  ),
  "checkCertificateRevocationListOnReceive": z.boolean().describe(
    "The value indicating whether to check for certificate revocation list on receive.",
  ),
  "encryptionAlgorithm": z.string().describe(
    "The encryption algorithm. Known values: NotSpecified, None, DES3, RC2, AES128, AES192, AES256.",
  ),
  "signingAlgorithm": z.string().describe(
    "The signing algorithm. Known values: NotSpecified, Default, SHA1, SHA2256, SHA2384, SHA2512.",
  ).nullish(),
});

const AS2EnvelopeSettingsInput = z.object({
  "messageContentType": z.string().describe("The message content type."),
  "transmitFileNameInMimeHeader": z.boolean().describe(
    "The value indicating whether to transmit file name in mime header.",
  ),
  "fileNameTemplate": z.string().describe("The template for file name."),
  "suspendMessageOnFileNameGenerationError": z.boolean().describe(
    "The value indicating whether to suspend message on file name generation error.",
  ),
  "autogenerateFileName": z.boolean().describe(
    "The value indicating whether to auto generate file name.",
  ),
});

const AS2ErrorSettingsInput = z.object({
  "suspendDuplicateMessage": z.boolean().describe(
    "The value indicating whether to suspend duplicate message.",
  ),
  "resendIfMDNNotReceived": z.boolean().describe(
    "The value indicating whether to resend message If MDN is not received.",
  ),
});

const AS2ProtocolSettingsInput = z.object({
  "messageConnectionSettings": AS2MessageConnectionSettingsInput.describe(
    "The message connection settings.",
  ),
  "acknowledgementConnectionSettings": AS2AcknowledgementConnectionSettingsInput
    .describe("The acknowledgement connection settings."),
  "mdnSettings": AS2MdnSettingsInput.describe("The MDN settings."),
  "securitySettings": AS2SecuritySettingsInput.describe(
    "The security settings.",
  ),
  "validationSettings": AS2ValidationSettingsInput.describe(
    "The validation settings.",
  ),
  "envelopeSettings": AS2EnvelopeSettingsInput.describe(
    "The envelope settings.",
  ),
  "errorSettings": AS2ErrorSettingsInput.describe("The error settings."),
});

const AS2OneWayAgreementInput = z.object({
  "senderBusinessIdentity": BusinessIdentityInput.describe(
    "The sender business identity",
  ),
  "receiverBusinessIdentity": BusinessIdentityInput.describe(
    "The receiver business identity",
  ),
  "protocolSettings": AS2ProtocolSettingsInput.describe(
    "The AS2 protocol settings.",
  ),
});

const AS2AgreementContentInput = z.object({
  "receiveAgreement": AS2OneWayAgreementInput.describe(
    "The AS2 one-way receive agreement.",
  ),
  "sendAgreement": AS2OneWayAgreementInput.describe(
    "The AS2 one-way send agreement.",
  ),
});

const X12ValidationSettingsInput = z.object({
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character set in the message.",
  ),
  "checkDuplicateInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate interchange control number.",
  ),
  "interchangeControlNumberValidityDays": z.number().int().describe(
    "The validity period of interchange control number.",
  ),
  "checkDuplicateGroupControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate group control number.",
  ),
  "checkDuplicateTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate transaction set control number.",
  ),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to Whether to validate EDI types.",
  ),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to Whether to validate XSD types.",
  ),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy. Known values: NotSpecified, NotAllowed, Optional, Mandatory.",
  ),
});

const X12FramingSettingsInput = z.object({
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ),
  "componentSeparator": z.number().int().describe("The component separator."),
  "replaceSeparatorsInPayload": z.boolean().describe(
    "The value indicating whether to replace separators in payload.",
  ),
  "replaceCharacter": z.number().int().describe("The replacement character."),
  "segmentTerminator": z.number().int().describe("The segment terminator."),
  "characterSet": z.string().describe(
    "The X12 character set. Known values: NotSpecified, Basic, Extended, UTF8.",
  ),
  "segmentTerminatorSuffix": z.enum([
    "NotSpecified",
    "None",
    "CR",
    "LF",
    "CRLF",
  ]).describe("The segment terminator suffix."),
});

const X12EnvelopeSettingsInput = z.object({
  "controlStandardsId": z.number().int().describe("The controls standards id."),
  "useControlStandardsIdAsRepetitionCharacter": z.boolean().describe(
    "The value indicating whether to use control standards id as repetition character.",
  ),
  "senderApplicationId": z.string().describe("The sender application id."),
  "receiverApplicationId": z.string().describe("The receiver application id."),
  "controlVersionNumber": z.string().describe("The control version number."),
  "interchangeControlNumberLowerBound": z.number().int().describe(
    "The interchange  control number lower bound.",
  ),
  "interchangeControlNumberUpperBound": z.number().int().describe(
    "The interchange  control number upper bound.",
  ),
  "rolloverInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to rollover interchange control number.",
  ),
  "enableDefaultGroupHeaders": z.boolean().describe(
    "The value indicating whether to enable default group headers.",
  ),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "groupControlNumberLowerBound": z.number().int().describe(
    "The group control number lower bound.",
  ),
  "groupControlNumberUpperBound": z.number().int().describe(
    "The group control number upper bound.",
  ),
  "rolloverGroupControlNumber": z.boolean().describe(
    "The value indicating whether to rollover group control number.",
  ),
  "groupHeaderAgencyCode": z.string().describe("The group header agency code."),
  "groupHeaderVersion": z.string().describe("The group header version."),
  "transactionSetControlNumberLowerBound": z.number().int().describe(
    "The transaction set control number lower bound.",
  ),
  "transactionSetControlNumberUpperBound": z.number().int().describe(
    "The transaction set control number upper bound.",
  ),
  "rolloverTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to rollover transaction set control number.",
  ),
  "transactionSetControlNumberPrefix": z.string().describe(
    "The transaction set control number prefix.",
  ).nullish(),
  "transactionSetControlNumberSuffix": z.string().describe(
    "The transaction set control number suffix.",
  ).nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to overwrite existing transaction set control number.",
  ),
  "groupHeaderDateFormat": z.string().describe(
    "The group header date format. Known values: NotSpecified, CCYYMMDD, YYMMDD.",
  ),
  "groupHeaderTimeFormat": z.string().describe(
    "The group header time format. Known values: NotSpecified, HHMM, HHMMSS, HHMMSSdd, HHMMSSd.",
  ),
  "usageIndicator": z.string().describe(
    "The usage indicator. Known values: NotSpecified, Test, Information, Production.",
  ),
});

const X12AcknowledgementSettingsInput = z.object({
  "needTechnicalAcknowledgement": z.boolean().describe(
    "The value indicating whether technical acknowledgement is needed.",
  ),
  "batchTechnicalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch the technical acknowledgements.",
  ),
  "needFunctionalAcknowledgement": z.boolean().describe(
    "The value indicating whether functional acknowledgement is needed.",
  ),
  "functionalAcknowledgementVersion": z.string().describe(
    "The functional acknowledgement version.",
  ).nullish(),
  "batchFunctionalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch functional acknowledgements.",
  ),
  "needImplementationAcknowledgement": z.boolean().describe(
    "The value indicating whether implementation acknowledgement is needed.",
  ),
  "implementationAcknowledgementVersion": z.string().describe(
    "The implementation acknowledgement version.",
  ).nullish(),
  "batchImplementationAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch implementation acknowledgements.",
  ),
  "needLoopForValidMessages": z.boolean().describe(
    "The value indicating whether a loop is needed for valid messages.",
  ),
  "sendSynchronousAcknowledgement": z.boolean().describe(
    "The value indicating whether to send synchronous acknowledgement.",
  ),
  "acknowledgementControlNumberPrefix": z.string().describe(
    "The acknowledgement control number prefix.",
  ).nullish(),
  "acknowledgementControlNumberSuffix": z.string().describe(
    "The acknowledgement control number suffix.",
  ).nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().describe(
    "The acknowledgement control number lower bound.",
  ),
  "acknowledgementControlNumberUpperBound": z.number().int().describe(
    "The acknowledgement control number upper bound.",
  ),
  "rolloverAcknowledgementControlNumber": z.boolean().describe(
    "The value indicating whether to rollover acknowledgement control number.",
  ),
});

const X12MessageFilterInput = z.object({
  "messageFilterType": z.string().describe(
    "The message filter type. Known values: NotSpecified, Include, Exclude.",
  ),
});

const X12SecuritySettingsInput = z.object({
  "authorizationQualifier": z.string().describe("The authorization qualifier."),
  "authorizationValue": z.string().describe("The authorization value.")
    .nullish(),
  "securityQualifier": z.string().describe("The security qualifier."),
  "passwordValue": z.string().describe("The password value.").nullish(),
});

const X12ProcessingSettingsInput = z.object({
  "maskSecurityInfo": z.boolean().describe(
    "The value indicating whether to mask security information.",
  ),
  "convertImpliedDecimal": z.boolean().describe(
    "The value indicating whether to convert numerical type to implied decimal.",
  ),
  "preserveInterchange": z.boolean().describe(
    "The value indicating whether to preserve interchange.",
  ),
  "suspendInterchangeOnError": z.boolean().describe(
    "The value indicating whether to suspend interchange on error.",
  ),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().describe(
    "The value indicating whether to create empty xml tags for trailing separators.",
  ),
  "useDotAsDecimalSeparator": z.boolean().describe(
    "The value indicating whether to use dot as decimal separator.",
  ),
});

const X12EnvelopeOverrideInput = z.object({
  "targetNamespace": z.string().describe(
    "The target namespace on which this envelope settings has to be applied.",
  ),
  "protocolVersion": z.string().describe(
    "The protocol version on which this envelope settings has to be applied.",
  ),
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ),
  "responsibleAgencyCode": z.string().describe("The responsible agency code."),
  "headerVersion": z.string().describe("The header version."),
  "senderApplicationId": z.string().describe("The sender application id."),
  "receiverApplicationId": z.string().describe("The receiver application id."),
  "functionalIdentifierCode": z.string().describe(
    "The functional identifier code.",
  ).nullish(),
  "dateFormat": z.string().describe(
    "The date format. Known values: NotSpecified, CCYYMMDD, YYMMDD.",
  ),
  "timeFormat": z.string().describe(
    "The time format. Known values: NotSpecified, HHMM, HHMMSS, HHMMSSdd, HHMMSSd.",
  ),
});

const X12ValidationOverrideInput = z.object({
  "messageId": z.string().describe(
    "The message id on which the validation settings has to be applied.",
  ),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to validate EDI types.",
  ),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to validate XSD types.",
  ),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ),
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character Set.",
  ),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy. Known values: NotSpecified, NotAllowed, Optional, Mandatory.",
  ),
});

const X12MessageIdentifierInput = z.object({
  "messageId": z.string().describe("The message id."),
});

const X12SchemaReferenceInput = z.object({
  "messageId": z.string().describe("The message id."),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "schemaVersion": z.string().describe("The schema version."),
  "schemaName": z.string().describe("The schema name."),
});

const X12DelimiterOverridesInput = z.object({
  "protocolVersion": z.string().describe("The protocol version.").nullish(),
  "messageId": z.string().describe("The message id.").nullish(),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ),
  "componentSeparator": z.number().int().describe("The component separator."),
  "segmentTerminator": z.number().int().describe("The segment terminator."),
  "segmentTerminatorSuffix": z.enum([
    "NotSpecified",
    "None",
    "CR",
    "LF",
    "CRLF",
  ]).describe("The segment terminator suffix."),
  "replaceCharacter": z.number().int().describe("The replacement character."),
  "replaceSeparatorsInPayload": z.boolean().describe(
    "The value indicating whether to replace separators in payload.",
  ),
  "targetNamespace": z.string().describe(
    "The target namespace on which this delimiter settings has to be applied.",
  ).nullish(),
});

const X12ProtocolSettingsInput = z.object({
  "validationSettings": X12ValidationSettingsInput.describe(
    "The X12 validation settings.",
  ),
  "framingSettings": X12FramingSettingsInput.describe(
    "The X12 framing settings.",
  ),
  "envelopeSettings": X12EnvelopeSettingsInput.describe(
    "The X12 envelope settings.",
  ),
  "acknowledgementSettings": X12AcknowledgementSettingsInput.describe(
    "The X12 acknowledgment settings.",
  ),
  "messageFilter": X12MessageFilterInput.describe("The X12 message filter."),
  "securitySettings": X12SecuritySettingsInput.describe(
    "The X12 security settings.",
  ),
  "processingSettings": X12ProcessingSettingsInput.describe(
    "The X12 processing settings.",
  ),
  "envelopeOverrides": z.array(X12EnvelopeOverrideInput).describe(
    "The X12 envelope override settings.",
  ).nullish(),
  "validationOverrides": z.array(X12ValidationOverrideInput).describe(
    "The X12 validation override settings.",
  ).nullish(),
  "messageFilterList": z.array(X12MessageIdentifierInput).describe(
    "The X12 message filter list.",
  ).nullish(),
  "schemaReferences": z.array(X12SchemaReferenceInput).describe(
    "The X12 schema references.",
  ),
  "x12DelimiterOverrides": z.array(X12DelimiterOverridesInput).describe(
    "The X12 delimiter override settings.",
  ).nullish(),
});

const X12OneWayAgreementInput = z.object({
  "senderBusinessIdentity": BusinessIdentityInput.describe(
    "The sender business identity",
  ),
  "receiverBusinessIdentity": BusinessIdentityInput.describe(
    "The receiver business identity",
  ),
  "protocolSettings": X12ProtocolSettingsInput.describe(
    "The X12 protocol settings.",
  ),
});

const X12AgreementContentInput = z.object({
  "receiveAgreement": X12OneWayAgreementInput.describe(
    "The X12 one-way receive agreement.",
  ),
  "sendAgreement": X12OneWayAgreementInput.describe(
    "The X12 one-way send agreement.",
  ),
});

const EdifactValidationSettingsInput = z.object({
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character set in the message.",
  ),
  "checkDuplicateInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate interchange control number.",
  ),
  "interchangeControlNumberValidityDays": z.number().int().describe(
    "The validity period of interchange control number.",
  ),
  "checkDuplicateGroupControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate group control number.",
  ),
  "checkDuplicateTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate transaction set control number.",
  ),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to Whether to validate EDI types.",
  ),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to Whether to validate XSD types.",
  ),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy. Known values: NotSpecified, NotAllowed, Optional, Mandatory.",
  ),
});

const EdifactFramingSettingsInput = z.object({
  "serviceCodeListDirectoryVersion": z.string().describe(
    "The service code list directory version.",
  ).nullish(),
  "characterEncoding": z.string().describe("The character encoding.").nullish(),
  "protocolVersion": z.number().int().describe("The protocol version."),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ),
  "componentSeparator": z.number().int().describe("The component separator."),
  "segmentTerminator": z.number().int().describe("The segment terminator."),
  "releaseIndicator": z.number().int().describe("The release indicator."),
  "repetitionSeparator": z.number().int().describe("The repetition separator."),
  "characterSet": z.string().describe(
    "The EDIFACT frame setting characterSet. Known values: NotSpecified, UNOB, UNOA, UNOC, UNOD, UNOE, UNOF, UNOG, UNOH, UNOI, UNOJ, UNOK, UNOX, UNOY, KECA.",
  ),
  "decimalPointIndicator": z.enum(["NotSpecified", "Comma", "Decimal"])
    .describe("The EDIFACT frame setting decimal indicator."),
  "segmentTerminatorSuffix": z.enum([
    "NotSpecified",
    "None",
    "CR",
    "LF",
    "CRLF",
  ]).describe("The EDIFACT frame setting segment terminator suffix."),
});

const EdifactEnvelopeSettingsInput = z.object({
  "groupAssociationAssignedCode": z.string().describe(
    "The group association assigned code.",
  ).nullish(),
  "communicationAgreementId": z.string().describe(
    "The communication agreement id.",
  ).nullish(),
  "applyDelimiterStringAdvice": z.boolean().describe(
    "The value indicating whether to apply delimiter string advice.",
  ),
  "createGroupingSegments": z.boolean().describe(
    "The value indicating whether to create grouping segments.",
  ),
  "enableDefaultGroupHeaders": z.boolean().describe(
    "The value indicating whether to enable default group headers.",
  ),
  "recipientReferencePasswordValue": z.string().describe(
    "The recipient reference password value.",
  ).nullish(),
  "recipientReferencePasswordQualifier": z.string().describe(
    "The recipient reference password qualifier.",
  ).nullish(),
  "applicationReferenceId": z.string().describe("The application reference id.")
    .nullish(),
  "processingPriorityCode": z.string().describe("The processing priority code.")
    .nullish(),
  "interchangeControlNumberLowerBound": z.number().int().describe(
    "The interchange control number lower bound.",
  ),
  "interchangeControlNumberUpperBound": z.number().int().describe(
    "The interchange control number upper bound.",
  ),
  "rolloverInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to rollover interchange control number.",
  ),
  "interchangeControlNumberPrefix": z.string().describe(
    "The interchange control number prefix.",
  ).nullish(),
  "interchangeControlNumberSuffix": z.string().describe(
    "The interchange control number suffix.",
  ).nullish(),
  "senderReverseRoutingAddress": z.string().describe(
    "The sender reverse routing address.",
  ).nullish(),
  "receiverReverseRoutingAddress": z.string().describe(
    "The receiver reverse routing address.",
  ).nullish(),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "groupControllingAgencyCode": z.string().describe(
    "The group controlling agency code.",
  ).nullish(),
  "groupMessageVersion": z.string().describe("The group message version.")
    .nullish(),
  "groupMessageRelease": z.string().describe("The group message release.")
    .nullish(),
  "groupControlNumberLowerBound": z.number().int().describe(
    "The group control number lower bound.",
  ),
  "groupControlNumberUpperBound": z.number().int().describe(
    "The group control number upper bound.",
  ),
  "rolloverGroupControlNumber": z.boolean().describe(
    "The value indicating whether to rollover group control number.",
  ),
  "groupControlNumberPrefix": z.string().describe(
    "The group control number prefix.",
  ).nullish(),
  "groupControlNumberSuffix": z.string().describe(
    "The group control number suffix.",
  ).nullish(),
  "groupApplicationReceiverQualifier": z.string().describe(
    "The group application receiver qualifier.",
  ).nullish(),
  "groupApplicationReceiverId": z.string().describe(
    "The group application receiver id.",
  ).nullish(),
  "groupApplicationSenderQualifier": z.string().describe(
    "The group application sender qualifier.",
  ).nullish(),
  "groupApplicationSenderId": z.string().describe(
    "The group application sender id.",
  ).nullish(),
  "groupApplicationPassword": z.string().meta({ sensitive: true }).describe(
    "The group application password.",
  ).nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to overwrite existing transaction set control number.",
  ),
  "transactionSetControlNumberPrefix": z.string().describe(
    "The transaction set control number prefix.",
  ).nullish(),
  "transactionSetControlNumberSuffix": z.string().describe(
    "The transaction set control number suffix.",
  ).nullish(),
  "transactionSetControlNumberLowerBound": z.number().int().describe(
    "The transaction set control number lower bound.",
  ),
  "transactionSetControlNumberUpperBound": z.number().int().describe(
    "The transaction set control number upper bound.",
  ),
  "rolloverTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to rollover transaction set control number.",
  ),
  "isTestInterchange": z.boolean().describe(
    "The value indicating whether the message is a test interchange.",
  ),
  "senderInternalIdentification": z.string().describe(
    "The sender internal identification.",
  ).nullish(),
  "senderInternalSubIdentification": z.string().describe(
    "The sender internal sub identification.",
  ).nullish(),
  "receiverInternalIdentification": z.string().describe(
    "The receiver internal identification.",
  ).nullish(),
  "receiverInternalSubIdentification": z.string().describe(
    "The receiver internal sub identification.",
  ).nullish(),
});

const EdifactAcknowledgementSettingsInput = z.object({
  "needTechnicalAcknowledgement": z.boolean().describe(
    "The value indicating whether technical acknowledgement is needed.",
  ),
  "batchTechnicalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch the technical acknowledgements.",
  ),
  "needFunctionalAcknowledgement": z.boolean().describe(
    "The value indicating whether functional acknowledgement is needed.",
  ),
  "batchFunctionalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch functional acknowledgements.",
  ),
  "needLoopForValidMessages": z.boolean().describe(
    "The value indicating whether a loop is needed for valid messages.",
  ),
  "sendSynchronousAcknowledgement": z.boolean().describe(
    "The value indicating whether to send synchronous acknowledgement.",
  ),
  "acknowledgementControlNumberPrefix": z.string().describe(
    "The acknowledgement control number prefix.",
  ).nullish(),
  "acknowledgementControlNumberSuffix": z.string().describe(
    "The acknowledgement control number suffix.",
  ).nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().describe(
    "The acknowledgement control number lower bound.",
  ),
  "acknowledgementControlNumberUpperBound": z.number().int().describe(
    "The acknowledgement control number upper bound.",
  ),
  "rolloverAcknowledgementControlNumber": z.boolean().describe(
    "The value indicating whether to rollover acknowledgement control number.",
  ),
});

const EdifactMessageFilterInput = z.object({
  "messageFilterType": z.string().describe(
    "The message filter type. Known values: NotSpecified, Include, Exclude.",
  ),
});

const EdifactProcessingSettingsInput = z.object({
  "maskSecurityInfo": z.boolean().describe(
    "The value indicating whether to mask security information.",
  ),
  "preserveInterchange": z.boolean().describe(
    "The value indicating whether to preserve interchange.",
  ),
  "suspendInterchangeOnError": z.boolean().describe(
    "The value indicating whether to suspend interchange on error.",
  ),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().describe(
    "The value indicating whether to create empty xml tags for trailing separators.",
  ),
  "useDotAsDecimalSeparator": z.boolean().describe(
    "The value indicating whether to use dot as decimal separator.",
  ),
});

const EdifactEnvelopeOverrideInput = z.object({
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ).nullish(),
  "messageVersion": z.string().describe(
    "The message version on which this envelope settings has to be applied.",
  ).nullish(),
  "messageRelease": z.string().describe(
    "The message release version on which this envelope settings has to be applied.",
  ).nullish(),
  "messageAssociationAssignedCode": z.string().describe(
    "The message association assigned code.",
  ).nullish(),
  "targetNamespace": z.string().describe(
    "The target namespace on which this envelope settings has to be applied.",
  ).nullish(),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "senderApplicationQualifier": z.string().describe(
    "The sender application qualifier.",
  ).nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "receiverApplicationQualifier": z.string().describe(
    "The receiver application qualifier.",
  ).nullish(),
  "receiverApplicationId": z.string().describe("The receiver application id.")
    .nullish(),
  "controllingAgencyCode": z.string().describe("The controlling agency code.")
    .nullish(),
  "groupHeaderMessageVersion": z.string().describe(
    "The group header message version.",
  ).nullish(),
  "groupHeaderMessageRelease": z.string().describe(
    "The group header message release.",
  ).nullish(),
  "associationAssignedCode": z.string().describe(
    "The association assigned code.",
  ).nullish(),
  "applicationPassword": z.string().meta({ sensitive: true }).describe(
    "The application password.",
  ).nullish(),
});

const EdifactMessageIdentifierInput = z.object({
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ),
});

const EdifactSchemaReferenceInput = z.object({
  "messageId": z.string().describe("The message id."),
  "messageVersion": z.string().describe("The message version."),
  "messageRelease": z.string().describe("The message release version."),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "senderApplicationQualifier": z.string().describe(
    "The sender application qualifier.",
  ).nullish(),
  "associationAssignedCode": z.string().describe(
    "The association assigned code.",
  ).nullish(),
  "schemaName": z.string().describe("The schema name."),
});

const EdifactValidationOverrideInput = z.object({
  "messageId": z.string().describe(
    "The message id on which the validation settings has to be applied.",
  ),
  "enforceCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character Set.",
  ),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to validate EDI types.",
  ),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to validate XSD types.",
  ),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy. Known values: NotSpecified, NotAllowed, Optional, Mandatory.",
  ),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ),
});

const EdifactDelimiterOverrideInput = z.object({
  "messageId": z.string().describe("The message id.").nullish(),
  "messageVersion": z.string().describe("The message version.").nullish(),
  "messageRelease": z.string().describe("The message release.").nullish(),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ),
  "componentSeparator": z.number().int().describe("The component separator."),
  "segmentTerminator": z.number().int().describe("The segment terminator."),
  "repetitionSeparator": z.number().int().describe("The repetition separator."),
  "segmentTerminatorSuffix": z.enum([
    "NotSpecified",
    "None",
    "CR",
    "LF",
    "CRLF",
  ]).describe("The segment terminator suffix."),
  "decimalPointIndicator": z.enum(["NotSpecified", "Comma", "Decimal"])
    .describe("The decimal point indicator."),
  "releaseIndicator": z.number().int().describe("The release indicator."),
  "messageAssociationAssignedCode": z.string().describe(
    "The message association assigned code.",
  ).nullish(),
  "targetNamespace": z.string().describe(
    "The target namespace on which this delimiter settings has to be applied.",
  ).nullish(),
});

const EdifactProtocolSettingsInput = z.object({
  "validationSettings": EdifactValidationSettingsInput.describe(
    "The EDIFACT validation settings.",
  ),
  "framingSettings": EdifactFramingSettingsInput.describe(
    "The EDIFACT framing settings.",
  ),
  "envelopeSettings": EdifactEnvelopeSettingsInput.describe(
    "The EDIFACT envelope settings.",
  ),
  "acknowledgementSettings": EdifactAcknowledgementSettingsInput.describe(
    "The EDIFACT acknowledgement settings.",
  ),
  "messageFilter": EdifactMessageFilterInput.describe(
    "The EDIFACT message filter.",
  ),
  "processingSettings": EdifactProcessingSettingsInput.describe(
    "The EDIFACT processing Settings.",
  ),
  "envelopeOverrides": z.array(EdifactEnvelopeOverrideInput).describe(
    "The EDIFACT envelope override settings.",
  ).nullish(),
  "messageFilterList": z.array(EdifactMessageIdentifierInput).describe(
    "The EDIFACT message filter list.",
  ).nullish(),
  "schemaReferences": z.array(EdifactSchemaReferenceInput).describe(
    "The EDIFACT schema references.",
  ),
  "validationOverrides": z.array(EdifactValidationOverrideInput).describe(
    "The EDIFACT validation override settings.",
  ).nullish(),
  "edifactDelimiterOverrides": z.array(EdifactDelimiterOverrideInput).describe(
    "The EDIFACT delimiter override settings.",
  ).nullish(),
});

const EdifactOneWayAgreementInput = z.object({
  "senderBusinessIdentity": BusinessIdentityInput.describe(
    "The sender business identity",
  ),
  "receiverBusinessIdentity": BusinessIdentityInput.describe(
    "The receiver business identity",
  ),
  "protocolSettings": EdifactProtocolSettingsInput.describe(
    "The EDIFACT protocol settings.",
  ),
});

const EdifactAgreementContentInput = z.object({
  "receiveAgreement": EdifactOneWayAgreementInput.describe(
    "The EDIFACT one-way receive agreement.",
  ),
  "sendAgreement": EdifactOneWayAgreementInput.describe(
    "The EDIFACT one-way send agreement.",
  ),
});

const AgreementContentInput = z.object({
  "aS2": AS2AgreementContentInput.describe("The AS2 agreement content.")
    .nullish(),
  "x12": X12AgreementContentInput.describe("The X12 agreement content.")
    .nullish(),
  "edifact": EdifactAgreementContentInput.describe(
    "The EDIFACT agreement content.",
  ).nullish(),
});

const IntegrationAccountAgreementPropertiesInput = z.object({
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "agreementType": z.enum(["NotSpecified", "AS2", "X12", "Edifact"]).describe(
    "The agreement type.",
  ),
  "hostPartner": z.string().describe(
    "The integration account partner that is set as host partner for this agreement.",
  ),
  "guestPartner": z.string().describe(
    "The integration account partner that is set as guest partner for this agreement.",
  ),
  "hostIdentity": BusinessIdentityInput.describe(
    "The business identity of the host partner.",
  ),
  "guestIdentity": BusinessIdentityInput.describe(
    "The business identity of the guest partner.",
  ),
  "content": AgreementContentInput.describe("The agreement content."),
});

const BusinessIdentityCreate: z.ZodType = z.object({
  "qualifier": z.string().nullish(),
  "value": z.string().nullish(),
});

const AS2MessageConnectionSettingsCreate: z.ZodType = z.object({
  "ignoreCertificateNameMismatch": z.boolean().nullish(),
  "supportHttpStatusCodeContinue": z.boolean().nullish(),
  "keepHttpConnectionAlive": z.boolean().nullish(),
  "unfoldHttpHeaders": z.boolean().nullish(),
});

const AS2AcknowledgementConnectionSettingsCreate: z.ZodType = z.object({
  "ignoreCertificateNameMismatch": z.boolean().nullish(),
  "supportHttpStatusCodeContinue": z.boolean().nullish(),
  "keepHttpConnectionAlive": z.boolean().nullish(),
  "unfoldHttpHeaders": z.boolean().nullish(),
});

const AS2MdnSettingsCreate: z.ZodType = z.object({
  "needMDN": z.boolean().nullish(),
  "signMDN": z.boolean().nullish(),
  "sendMDNAsynchronously": z.boolean().nullish(),
  "receiptDeliveryUrl": z.string().nullish(),
  "dispositionNotificationTo": z.string().nullish(),
  "signOutboundMDNIfOptional": z.boolean().nullish(),
  "mdnText": z.string().nullish(),
  "sendInboundMDNToMessageBox": z.boolean().nullish(),
  "micHashingAlgorithm": z.string().nullish(),
});

const AS2SecuritySettingsCreate: z.ZodType = z.object({
  "overrideGroupSigningCertificate": z.boolean().nullish(),
  "signingCertificateName": z.string().nullish(),
  "encryptionCertificateName": z.string().nullish(),
  "enableNRRForInboundEncodedMessages": z.boolean().nullish(),
  "enableNRRForInboundDecodedMessages": z.boolean().nullish(),
  "enableNRRForOutboundMDN": z.boolean().nullish(),
  "enableNRRForOutboundEncodedMessages": z.boolean().nullish(),
  "enableNRRForOutboundDecodedMessages": z.boolean().nullish(),
  "enableNRRForInboundMDN": z.boolean().nullish(),
  "sha2AlgorithmFormat": z.string().nullish(),
});

const AS2ValidationSettingsCreate: z.ZodType = z.object({
  "overrideMessageProperties": z.boolean().nullish(),
  "encryptMessage": z.boolean().nullish(),
  "signMessage": z.boolean().nullish(),
  "compressMessage": z.boolean().nullish(),
  "checkDuplicateMessage": z.boolean().nullish(),
  "interchangeDuplicatesValidityDays": z.number().int().nullish(),
  "checkCertificateRevocationListOnSend": z.boolean().nullish(),
  "checkCertificateRevocationListOnReceive": z.boolean().nullish(),
  "encryptionAlgorithm": z.string().nullish(),
  "signingAlgorithm": z.string().nullish(),
});

const AS2EnvelopeSettingsCreate: z.ZodType = z.object({
  "messageContentType": z.string().nullish(),
  "transmitFileNameInMimeHeader": z.boolean().nullish(),
  "fileNameTemplate": z.string().nullish(),
  "suspendMessageOnFileNameGenerationError": z.boolean().nullish(),
  "autogenerateFileName": z.boolean().nullish(),
});

const AS2ErrorSettingsCreate: z.ZodType = z.object({
  "suspendDuplicateMessage": z.boolean().nullish(),
  "resendIfMDNNotReceived": z.boolean().nullish(),
});

const AS2ProtocolSettingsCreate: z.ZodType = z.object({
  "messageConnectionSettings": AS2MessageConnectionSettingsCreate.nullish(),
  "acknowledgementConnectionSettings":
    AS2AcknowledgementConnectionSettingsCreate.nullish(),
  "mdnSettings": AS2MdnSettingsCreate.nullish(),
  "securitySettings": AS2SecuritySettingsCreate.nullish(),
  "validationSettings": AS2ValidationSettingsCreate.nullish(),
  "envelopeSettings": AS2EnvelopeSettingsCreate.nullish(),
  "errorSettings": AS2ErrorSettingsCreate.nullish(),
});

const AS2OneWayAgreementCreate: z.ZodType = z.object({
  "senderBusinessIdentity": BusinessIdentityCreate.nullish(),
  "receiverBusinessIdentity": BusinessIdentityCreate.nullish(),
  "protocolSettings": AS2ProtocolSettingsCreate.nullish(),
});

const AS2AgreementContentCreate: z.ZodType = z.object({
  "receiveAgreement": AS2OneWayAgreementCreate.nullish(),
  "sendAgreement": AS2OneWayAgreementCreate.nullish(),
});

const X12ValidationSettingsCreate: z.ZodType = z.object({
  "validateCharacterSet": z.boolean().nullish(),
  "checkDuplicateInterchangeControlNumber": z.boolean().nullish(),
  "interchangeControlNumberValidityDays": z.number().int().nullish(),
  "checkDuplicateGroupControlNumber": z.boolean().nullish(),
  "checkDuplicateTransactionSetControlNumber": z.boolean().nullish(),
  "validateEDITypes": z.boolean().nullish(),
  "validateXSDTypes": z.boolean().nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trailingSeparatorPolicy": z.string().nullish(),
});

const X12FramingSettingsCreate: z.ZodType = z.object({
  "dataElementSeparator": z.number().int().nullish(),
  "componentSeparator": z.number().int().nullish(),
  "replaceSeparatorsInPayload": z.boolean().nullish(),
  "replaceCharacter": z.number().int().nullish(),
  "segmentTerminator": z.number().int().nullish(),
  "characterSet": z.string().nullish(),
  "segmentTerminatorSuffix": z.string().nullish(),
});

const X12EnvelopeSettingsCreate: z.ZodType = z.object({
  "controlStandardsId": z.number().int().nullish(),
  "useControlStandardsIdAsRepetitionCharacter": z.boolean().nullish(),
  "senderApplicationId": z.string().nullish(),
  "receiverApplicationId": z.string().nullish(),
  "controlVersionNumber": z.string().nullish(),
  "interchangeControlNumberLowerBound": z.number().int().nullish(),
  "interchangeControlNumberUpperBound": z.number().int().nullish(),
  "rolloverInterchangeControlNumber": z.boolean().nullish(),
  "enableDefaultGroupHeaders": z.boolean().nullish(),
  "functionalGroupId": z.string().nullish(),
  "groupControlNumberLowerBound": z.number().int().nullish(),
  "groupControlNumberUpperBound": z.number().int().nullish(),
  "rolloverGroupControlNumber": z.boolean().nullish(),
  "groupHeaderAgencyCode": z.string().nullish(),
  "groupHeaderVersion": z.string().nullish(),
  "transactionSetControlNumberLowerBound": z.number().int().nullish(),
  "transactionSetControlNumberUpperBound": z.number().int().nullish(),
  "rolloverTransactionSetControlNumber": z.boolean().nullish(),
  "transactionSetControlNumberPrefix": z.string().nullish(),
  "transactionSetControlNumberSuffix": z.string().nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().nullish(),
  "groupHeaderDateFormat": z.string().nullish(),
  "groupHeaderTimeFormat": z.string().nullish(),
  "usageIndicator": z.string().nullish(),
});

const X12AcknowledgementSettingsCreate: z.ZodType = z.object({
  "needTechnicalAcknowledgement": z.boolean().nullish(),
  "batchTechnicalAcknowledgements": z.boolean().nullish(),
  "needFunctionalAcknowledgement": z.boolean().nullish(),
  "functionalAcknowledgementVersion": z.string().nullish(),
  "batchFunctionalAcknowledgements": z.boolean().nullish(),
  "needImplementationAcknowledgement": z.boolean().nullish(),
  "implementationAcknowledgementVersion": z.string().nullish(),
  "batchImplementationAcknowledgements": z.boolean().nullish(),
  "needLoopForValidMessages": z.boolean().nullish(),
  "sendSynchronousAcknowledgement": z.boolean().nullish(),
  "acknowledgementControlNumberPrefix": z.string().nullish(),
  "acknowledgementControlNumberSuffix": z.string().nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().nullish(),
  "acknowledgementControlNumberUpperBound": z.number().int().nullish(),
  "rolloverAcknowledgementControlNumber": z.boolean().nullish(),
});

const X12MessageFilterCreate: z.ZodType = z.object({
  "messageFilterType": z.string().nullish(),
});

const X12SecuritySettingsCreate: z.ZodType = z.object({
  "authorizationQualifier": z.string().nullish(),
  "authorizationValue": z.string().nullish(),
  "securityQualifier": z.string().nullish(),
  "passwordValue": z.string().nullish(),
});

const X12ProcessingSettingsCreate: z.ZodType = z.object({
  "maskSecurityInfo": z.boolean().nullish(),
  "convertImpliedDecimal": z.boolean().nullish(),
  "preserveInterchange": z.boolean().nullish(),
  "suspendInterchangeOnError": z.boolean().nullish(),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().nullish(),
  "useDotAsDecimalSeparator": z.boolean().nullish(),
});

const X12EnvelopeOverrideCreate: z.ZodType = z.object({
  "targetNamespace": z.string().nullish(),
  "protocolVersion": z.string().nullish(),
  "messageId": z.string().nullish(),
  "responsibleAgencyCode": z.string().nullish(),
  "headerVersion": z.string().nullish(),
  "senderApplicationId": z.string().nullish(),
  "receiverApplicationId": z.string().nullish(),
  "functionalIdentifierCode": z.string().nullish(),
  "dateFormat": z.string().nullish(),
  "timeFormat": z.string().nullish(),
});

const X12ValidationOverrideCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "validateEDITypes": z.boolean().nullish(),
  "validateXSDTypes": z.boolean().nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "validateCharacterSet": z.boolean().nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trailingSeparatorPolicy": z.string().nullish(),
});

const X12MessageIdentifierCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
});

const X12SchemaReferenceCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "senderApplicationId": z.string().nullish(),
  "schemaVersion": z.string().nullish(),
  "schemaName": z.string().nullish(),
});

const X12DelimiterOverridesCreate: z.ZodType = z.object({
  "protocolVersion": z.string().nullish(),
  "messageId": z.string().nullish(),
  "dataElementSeparator": z.number().int().nullish(),
  "componentSeparator": z.number().int().nullish(),
  "segmentTerminator": z.number().int().nullish(),
  "segmentTerminatorSuffix": z.string().nullish(),
  "replaceCharacter": z.number().int().nullish(),
  "replaceSeparatorsInPayload": z.boolean().nullish(),
  "targetNamespace": z.string().nullish(),
});

const X12ProtocolSettingsCreate: z.ZodType = z.object({
  "validationSettings": X12ValidationSettingsCreate.nullish(),
  "framingSettings": X12FramingSettingsCreate.nullish(),
  "envelopeSettings": X12EnvelopeSettingsCreate.nullish(),
  "acknowledgementSettings": X12AcknowledgementSettingsCreate.nullish(),
  "messageFilter": X12MessageFilterCreate.nullish(),
  "securitySettings": X12SecuritySettingsCreate.nullish(),
  "processingSettings": X12ProcessingSettingsCreate.nullish(),
  "envelopeOverrides": z.array(X12EnvelopeOverrideCreate).nullish(),
  "validationOverrides": z.array(X12ValidationOverrideCreate).nullish(),
  "messageFilterList": z.array(X12MessageIdentifierCreate).nullish(),
  "schemaReferences": z.array(X12SchemaReferenceCreate).nullish(),
  "x12DelimiterOverrides": z.array(X12DelimiterOverridesCreate).nullish(),
});

const X12OneWayAgreementCreate: z.ZodType = z.object({
  "senderBusinessIdentity": BusinessIdentityCreate.nullish(),
  "receiverBusinessIdentity": BusinessIdentityCreate.nullish(),
  "protocolSettings": X12ProtocolSettingsCreate.nullish(),
});

const X12AgreementContentCreate: z.ZodType = z.object({
  "receiveAgreement": X12OneWayAgreementCreate.nullish(),
  "sendAgreement": X12OneWayAgreementCreate.nullish(),
});

const EdifactValidationSettingsCreate: z.ZodType = z.object({
  "validateCharacterSet": z.boolean().nullish(),
  "checkDuplicateInterchangeControlNumber": z.boolean().nullish(),
  "interchangeControlNumberValidityDays": z.number().int().nullish(),
  "checkDuplicateGroupControlNumber": z.boolean().nullish(),
  "checkDuplicateTransactionSetControlNumber": z.boolean().nullish(),
  "validateEDITypes": z.boolean().nullish(),
  "validateXSDTypes": z.boolean().nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trailingSeparatorPolicy": z.string().nullish(),
});

const EdifactFramingSettingsCreate: z.ZodType = z.object({
  "serviceCodeListDirectoryVersion": z.string().nullish(),
  "characterEncoding": z.string().nullish(),
  "protocolVersion": z.number().int().nullish(),
  "dataElementSeparator": z.number().int().nullish(),
  "componentSeparator": z.number().int().nullish(),
  "segmentTerminator": z.number().int().nullish(),
  "releaseIndicator": z.number().int().nullish(),
  "repetitionSeparator": z.number().int().nullish(),
  "characterSet": z.string().nullish(),
  "decimalPointIndicator": z.string().nullish(),
  "segmentTerminatorSuffix": z.string().nullish(),
});

const EdifactEnvelopeSettingsCreate: z.ZodType = z.object({
  "groupAssociationAssignedCode": z.string().nullish(),
  "communicationAgreementId": z.string().nullish(),
  "applyDelimiterStringAdvice": z.boolean().nullish(),
  "createGroupingSegments": z.boolean().nullish(),
  "enableDefaultGroupHeaders": z.boolean().nullish(),
  "recipientReferencePasswordValue": z.string().nullish(),
  "recipientReferencePasswordQualifier": z.string().nullish(),
  "applicationReferenceId": z.string().nullish(),
  "processingPriorityCode": z.string().nullish(),
  "interchangeControlNumberLowerBound": z.number().int().nullish(),
  "interchangeControlNumberUpperBound": z.number().int().nullish(),
  "rolloverInterchangeControlNumber": z.boolean().nullish(),
  "interchangeControlNumberPrefix": z.string().nullish(),
  "interchangeControlNumberSuffix": z.string().nullish(),
  "senderReverseRoutingAddress": z.string().nullish(),
  "receiverReverseRoutingAddress": z.string().nullish(),
  "functionalGroupId": z.string().nullish(),
  "groupControllingAgencyCode": z.string().nullish(),
  "groupMessageVersion": z.string().nullish(),
  "groupMessageRelease": z.string().nullish(),
  "groupControlNumberLowerBound": z.number().int().nullish(),
  "groupControlNumberUpperBound": z.number().int().nullish(),
  "rolloverGroupControlNumber": z.boolean().nullish(),
  "groupControlNumberPrefix": z.string().nullish(),
  "groupControlNumberSuffix": z.string().nullish(),
  "groupApplicationReceiverQualifier": z.string().nullish(),
  "groupApplicationReceiverId": z.string().nullish(),
  "groupApplicationSenderQualifier": z.string().nullish(),
  "groupApplicationSenderId": z.string().nullish(),
  "groupApplicationPassword": z.string().nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().nullish(),
  "transactionSetControlNumberPrefix": z.string().nullish(),
  "transactionSetControlNumberSuffix": z.string().nullish(),
  "transactionSetControlNumberLowerBound": z.number().int().nullish(),
  "transactionSetControlNumberUpperBound": z.number().int().nullish(),
  "rolloverTransactionSetControlNumber": z.boolean().nullish(),
  "isTestInterchange": z.boolean().nullish(),
  "senderInternalIdentification": z.string().nullish(),
  "senderInternalSubIdentification": z.string().nullish(),
  "receiverInternalIdentification": z.string().nullish(),
  "receiverInternalSubIdentification": z.string().nullish(),
});

const EdifactAcknowledgementSettingsCreate: z.ZodType = z.object({
  "needTechnicalAcknowledgement": z.boolean().nullish(),
  "batchTechnicalAcknowledgements": z.boolean().nullish(),
  "needFunctionalAcknowledgement": z.boolean().nullish(),
  "batchFunctionalAcknowledgements": z.boolean().nullish(),
  "needLoopForValidMessages": z.boolean().nullish(),
  "sendSynchronousAcknowledgement": z.boolean().nullish(),
  "acknowledgementControlNumberPrefix": z.string().nullish(),
  "acknowledgementControlNumberSuffix": z.string().nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().nullish(),
  "acknowledgementControlNumberUpperBound": z.number().int().nullish(),
  "rolloverAcknowledgementControlNumber": z.boolean().nullish(),
});

const EdifactMessageFilterCreate: z.ZodType = z.object({
  "messageFilterType": z.string().nullish(),
});

const EdifactProcessingSettingsCreate: z.ZodType = z.object({
  "maskSecurityInfo": z.boolean().nullish(),
  "preserveInterchange": z.boolean().nullish(),
  "suspendInterchangeOnError": z.boolean().nullish(),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().nullish(),
  "useDotAsDecimalSeparator": z.boolean().nullish(),
});

const EdifactEnvelopeOverrideCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "messageVersion": z.string().nullish(),
  "messageRelease": z.string().nullish(),
  "messageAssociationAssignedCode": z.string().nullish(),
  "targetNamespace": z.string().nullish(),
  "functionalGroupId": z.string().nullish(),
  "senderApplicationQualifier": z.string().nullish(),
  "senderApplicationId": z.string().nullish(),
  "receiverApplicationQualifier": z.string().nullish(),
  "receiverApplicationId": z.string().nullish(),
  "controllingAgencyCode": z.string().nullish(),
  "groupHeaderMessageVersion": z.string().nullish(),
  "groupHeaderMessageRelease": z.string().nullish(),
  "associationAssignedCode": z.string().nullish(),
  "applicationPassword": z.string().nullish(),
});

const EdifactMessageIdentifierCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
});

const EdifactSchemaReferenceCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "messageVersion": z.string().nullish(),
  "messageRelease": z.string().nullish(),
  "senderApplicationId": z.string().nullish(),
  "senderApplicationQualifier": z.string().nullish(),
  "associationAssignedCode": z.string().nullish(),
  "schemaName": z.string().nullish(),
});

const EdifactValidationOverrideCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "enforceCharacterSet": z.boolean().nullish(),
  "validateEDITypes": z.boolean().nullish(),
  "validateXSDTypes": z.boolean().nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
  "trailingSeparatorPolicy": z.string().nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().nullish(),
});

const EdifactDelimiterOverrideCreate: z.ZodType = z.object({
  "messageId": z.string().nullish(),
  "messageVersion": z.string().nullish(),
  "messageRelease": z.string().nullish(),
  "dataElementSeparator": z.number().int().nullish(),
  "componentSeparator": z.number().int().nullish(),
  "segmentTerminator": z.number().int().nullish(),
  "repetitionSeparator": z.number().int().nullish(),
  "segmentTerminatorSuffix": z.string().nullish(),
  "decimalPointIndicator": z.string().nullish(),
  "releaseIndicator": z.number().int().nullish(),
  "messageAssociationAssignedCode": z.string().nullish(),
  "targetNamespace": z.string().nullish(),
});

const EdifactProtocolSettingsCreate: z.ZodType = z.object({
  "validationSettings": EdifactValidationSettingsCreate.nullish(),
  "framingSettings": EdifactFramingSettingsCreate.nullish(),
  "envelopeSettings": EdifactEnvelopeSettingsCreate.nullish(),
  "acknowledgementSettings": EdifactAcknowledgementSettingsCreate.nullish(),
  "messageFilter": EdifactMessageFilterCreate.nullish(),
  "processingSettings": EdifactProcessingSettingsCreate.nullish(),
  "envelopeOverrides": z.array(EdifactEnvelopeOverrideCreate).nullish(),
  "messageFilterList": z.array(EdifactMessageIdentifierCreate).nullish(),
  "schemaReferences": z.array(EdifactSchemaReferenceCreate).nullish(),
  "validationOverrides": z.array(EdifactValidationOverrideCreate).nullish(),
  "edifactDelimiterOverrides": z.array(EdifactDelimiterOverrideCreate)
    .nullish(),
});

const EdifactOneWayAgreementCreate: z.ZodType = z.object({
  "senderBusinessIdentity": BusinessIdentityCreate.nullish(),
  "receiverBusinessIdentity": BusinessIdentityCreate.nullish(),
  "protocolSettings": EdifactProtocolSettingsCreate.nullish(),
});

const EdifactAgreementContentCreate: z.ZodType = z.object({
  "receiveAgreement": EdifactOneWayAgreementCreate.nullish(),
  "sendAgreement": EdifactOneWayAgreementCreate.nullish(),
});

const AgreementContentCreate: z.ZodType = z.object({
  "aS2": AS2AgreementContentCreate.nullish(),
  "x12": X12AgreementContentCreate.nullish(),
  "edifact": EdifactAgreementContentCreate.nullish(),
});

const IntegrationAccountAgreementPropertiesCreate: z.ZodType = z.object({
  "metadata": z.unknown().nullish(),
  "agreementType": z.string().nullish(),
  "hostPartner": z.string().nullish(),
  "guestPartner": z.string().nullish(),
  "hostIdentity": BusinessIdentityCreate.nullish(),
  "guestIdentity": BusinessIdentityCreate.nullish(),
  "content": AgreementContentCreate.nullish(),
});

const BusinessIdentity = z.looseObject({
  "qualifier": z.string().describe(
    "The business identity qualifier e.g. as2identity, ZZ, ZZZ, 31, 32",
  ).nullish(),
  "value": z.string().describe("The user defined business identity value.")
    .nullish(),
});

const AS2MessageConnectionSettings = z.looseObject({
  "ignoreCertificateNameMismatch": z.boolean().describe(
    "The value indicating whether to ignore mismatch in certificate name.",
  ).nullish(),
  "supportHttpStatusCodeContinue": z.boolean().describe(
    "The value indicating whether to support HTTP status code 'CONTINUE'.",
  ).nullish(),
  "keepHttpConnectionAlive": z.boolean().describe(
    "The value indicating whether to keep the connection alive.",
  ).nullish(),
  "unfoldHttpHeaders": z.boolean().describe(
    "The value indicating whether to unfold the HTTP headers.",
  ).nullish(),
});

const AS2AcknowledgementConnectionSettings = z.looseObject({
  "ignoreCertificateNameMismatch": z.boolean().describe(
    "Indicates whether to ignore mismatch in certificate name.",
  ).nullish(),
  "supportHttpStatusCodeContinue": z.boolean().describe(
    "Indicates whether to support HTTP status code 'CONTINUE'.",
  ).nullish(),
  "keepHttpConnectionAlive": z.boolean().describe(
    "Indicates whether to keep the connection alive.",
  ).nullish(),
  "unfoldHttpHeaders": z.boolean().describe(
    "Indicates whether to unfold the HTTP headers.",
  ).nullish(),
});

const AS2MdnSettings = z.looseObject({
  "needMDN": z.boolean().describe(
    "The value indicating whether to send or request a MDN.",
  ).nullish(),
  "signMDN": z.boolean().describe(
    "The value indicating whether the MDN needs to be signed or not.",
  ).nullish(),
  "sendMDNAsynchronously": z.boolean().describe(
    "The value indicating whether to send the asynchronous MDN.",
  ).nullish(),
  "receiptDeliveryUrl": z.string().describe("The receipt delivery URL.")
    .nullish(),
  "dispositionNotificationTo": z.string().describe(
    "The disposition notification to header value.",
  ).nullish(),
  "signOutboundMDNIfOptional": z.boolean().describe(
    "The value indicating whether to sign the outbound MDN if optional.",
  ).nullish(),
  "mdnText": z.string().describe("The MDN text.").nullish(),
  "sendInboundMDNToMessageBox": z.boolean().describe(
    "The value indicating whether to send inbound MDN to message box.",
  ).nullish(),
  "micHashingAlgorithm": z.string().describe(
    "The signing or hashing algorithm.",
  ).nullish(),
});

const AS2SecuritySettings = z.looseObject({
  "overrideGroupSigningCertificate": z.boolean().describe(
    "The value indicating whether to send or request a MDN.",
  ).nullish(),
  "signingCertificateName": z.string().describe(
    "The name of the signing certificate.",
  ).nullish(),
  "encryptionCertificateName": z.string().describe(
    "The name of the encryption certificate.",
  ).nullish(),
  "enableNRRForInboundEncodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound encoded messages.",
  ).nullish(),
  "enableNRRForInboundDecodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound decoded messages.",
  ).nullish(),
  "enableNRRForOutboundMDN": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound MDN.",
  ).nullish(),
  "enableNRRForOutboundEncodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound encoded messages.",
  ).nullish(),
  "enableNRRForOutboundDecodedMessages": z.boolean().describe(
    "The value indicating whether to enable NRR for outbound decoded messages.",
  ).nullish(),
  "enableNRRForInboundMDN": z.boolean().describe(
    "The value indicating whether to enable NRR for inbound MDN.",
  ).nullish(),
  "sha2AlgorithmFormat": z.string().describe(
    "The Sha2 algorithm format. Valid values are Sha2, ShaHashSize, ShaHyphenHashSize, Sha2UnderscoreHashSize.",
  ).nullish(),
});

const AS2ValidationSettings = z.looseObject({
  "overrideMessageProperties": z.boolean().describe(
    "The value indicating whether to override incoming message properties with those in agreement.",
  ).nullish(),
  "encryptMessage": z.boolean().describe(
    "The value indicating whether the message has to be encrypted.",
  ).nullish(),
  "signMessage": z.boolean().describe(
    "The value indicating whether the message has to be signed.",
  ).nullish(),
  "compressMessage": z.boolean().describe(
    "The value indicating whether the message has to be compressed.",
  ).nullish(),
  "checkDuplicateMessage": z.boolean().describe(
    "The value indicating whether to check for duplicate message.",
  ).nullish(),
  "interchangeDuplicatesValidityDays": z.number().int().describe(
    "The number of days to look back for duplicate interchange.",
  ).nullish(),
  "checkCertificateRevocationListOnSend": z.boolean().describe(
    "The value indicating whether to check for certificate revocation list on send.",
  ).nullish(),
  "checkCertificateRevocationListOnReceive": z.boolean().describe(
    "The value indicating whether to check for certificate revocation list on receive.",
  ).nullish(),
  "encryptionAlgorithm": z.string().describe("The encryption algorithm.")
    .nullish(),
  "signingAlgorithm": z.string().describe("The signing algorithm.").nullish(),
});

const AS2EnvelopeSettings = z.looseObject({
  "messageContentType": z.string().describe("The message content type.")
    .nullish(),
  "transmitFileNameInMimeHeader": z.boolean().describe(
    "The value indicating whether to transmit file name in mime header.",
  ).nullish(),
  "fileNameTemplate": z.string().describe("The template for file name.")
    .nullish(),
  "suspendMessageOnFileNameGenerationError": z.boolean().describe(
    "The value indicating whether to suspend message on file name generation error.",
  ).nullish(),
  "autogenerateFileName": z.boolean().describe(
    "The value indicating whether to auto generate file name.",
  ).nullish(),
});

const AS2ErrorSettings = z.looseObject({
  "suspendDuplicateMessage": z.boolean().describe(
    "The value indicating whether to suspend duplicate message.",
  ).nullish(),
  "resendIfMDNNotReceived": z.boolean().describe(
    "The value indicating whether to resend message If MDN is not received.",
  ).nullish(),
});

const AS2ProtocolSettings = z.looseObject({
  "messageConnectionSettings": AS2MessageConnectionSettings.describe(
    "The message connection settings.",
  ).nullish(),
  "acknowledgementConnectionSettings": AS2AcknowledgementConnectionSettings
    .describe("The acknowledgement connection settings.").nullish(),
  "mdnSettings": AS2MdnSettings.describe("The MDN settings.").nullish(),
  "securitySettings": AS2SecuritySettings.describe("The security settings.")
    .nullish(),
  "validationSettings": AS2ValidationSettings.describe(
    "The validation settings.",
  ).nullish(),
  "envelopeSettings": AS2EnvelopeSettings.describe("The envelope settings.")
    .nullish(),
  "errorSettings": AS2ErrorSettings.describe("The error settings.").nullish(),
});

const AS2OneWayAgreement = z.looseObject({
  "senderBusinessIdentity": BusinessIdentity.describe(
    "The sender business identity",
  ).nullish(),
  "receiverBusinessIdentity": BusinessIdentity.describe(
    "The receiver business identity",
  ).nullish(),
  "protocolSettings": AS2ProtocolSettings.describe("The AS2 protocol settings.")
    .nullish(),
});

const AS2AgreementContent = z.looseObject({
  "receiveAgreement": AS2OneWayAgreement.describe(
    "The AS2 one-way receive agreement.",
  ).nullish(),
  "sendAgreement": AS2OneWayAgreement.describe(
    "The AS2 one-way send agreement.",
  ).nullish(),
});

const X12ValidationSettings = z.looseObject({
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character set in the message.",
  ).nullish(),
  "checkDuplicateInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate interchange control number.",
  ).nullish(),
  "interchangeControlNumberValidityDays": z.number().int().describe(
    "The validity period of interchange control number.",
  ).nullish(),
  "checkDuplicateGroupControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate group control number.",
  ).nullish(),
  "checkDuplicateTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate transaction set control number.",
  ).nullish(),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to Whether to validate EDI types.",
  ).nullish(),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to Whether to validate XSD types.",
  ).nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ).nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ).nullish(),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy.",
  ).nullish(),
});

const X12FramingSettings = z.looseObject({
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ).nullish(),
  "componentSeparator": z.number().int().describe("The component separator.")
    .nullish(),
  "replaceSeparatorsInPayload": z.boolean().describe(
    "The value indicating whether to replace separators in payload.",
  ).nullish(),
  "replaceCharacter": z.number().int().describe("The replacement character.")
    .nullish(),
  "segmentTerminator": z.number().int().describe("The segment terminator.")
    .nullish(),
  "characterSet": z.string().describe("The X12 character set.").nullish(),
  "segmentTerminatorSuffix": z.string().describe(
    "The segment terminator suffix.",
  ).nullish(),
});

const X12EnvelopeSettings = z.looseObject({
  "controlStandardsId": z.number().int().describe("The controls standards id.")
    .nullish(),
  "useControlStandardsIdAsRepetitionCharacter": z.boolean().describe(
    "The value indicating whether to use control standards id as repetition character.",
  ).nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "receiverApplicationId": z.string().describe("The receiver application id.")
    .nullish(),
  "controlVersionNumber": z.string().describe("The control version number.")
    .nullish(),
  "interchangeControlNumberLowerBound": z.number().int().describe(
    "The interchange  control number lower bound.",
  ).nullish(),
  "interchangeControlNumberUpperBound": z.number().int().describe(
    "The interchange  control number upper bound.",
  ).nullish(),
  "rolloverInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to rollover interchange control number.",
  ).nullish(),
  "enableDefaultGroupHeaders": z.boolean().describe(
    "The value indicating whether to enable default group headers.",
  ).nullish(),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "groupControlNumberLowerBound": z.number().int().describe(
    "The group control number lower bound.",
  ).nullish(),
  "groupControlNumberUpperBound": z.number().int().describe(
    "The group control number upper bound.",
  ).nullish(),
  "rolloverGroupControlNumber": z.boolean().describe(
    "The value indicating whether to rollover group control number.",
  ).nullish(),
  "groupHeaderAgencyCode": z.string().describe("The group header agency code.")
    .nullish(),
  "groupHeaderVersion": z.string().describe("The group header version.")
    .nullish(),
  "transactionSetControlNumberLowerBound": z.number().int().describe(
    "The transaction set control number lower bound.",
  ).nullish(),
  "transactionSetControlNumberUpperBound": z.number().int().describe(
    "The transaction set control number upper bound.",
  ).nullish(),
  "rolloverTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to rollover transaction set control number.",
  ).nullish(),
  "transactionSetControlNumberPrefix": z.string().describe(
    "The transaction set control number prefix.",
  ).nullish(),
  "transactionSetControlNumberSuffix": z.string().describe(
    "The transaction set control number suffix.",
  ).nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to overwrite existing transaction set control number.",
  ).nullish(),
  "groupHeaderDateFormat": z.string().describe("The group header date format.")
    .nullish(),
  "groupHeaderTimeFormat": z.string().describe("The group header time format.")
    .nullish(),
  "usageIndicator": z.string().describe("The usage indicator.").nullish(),
});

const X12AcknowledgementSettings = z.looseObject({
  "needTechnicalAcknowledgement": z.boolean().describe(
    "The value indicating whether technical acknowledgement is needed.",
  ).nullish(),
  "batchTechnicalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch the technical acknowledgements.",
  ).nullish(),
  "needFunctionalAcknowledgement": z.boolean().describe(
    "The value indicating whether functional acknowledgement is needed.",
  ).nullish(),
  "functionalAcknowledgementVersion": z.string().describe(
    "The functional acknowledgement version.",
  ).nullish(),
  "batchFunctionalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch functional acknowledgements.",
  ).nullish(),
  "needImplementationAcknowledgement": z.boolean().describe(
    "The value indicating whether implementation acknowledgement is needed.",
  ).nullish(),
  "implementationAcknowledgementVersion": z.string().describe(
    "The implementation acknowledgement version.",
  ).nullish(),
  "batchImplementationAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch implementation acknowledgements.",
  ).nullish(),
  "needLoopForValidMessages": z.boolean().describe(
    "The value indicating whether a loop is needed for valid messages.",
  ).nullish(),
  "sendSynchronousAcknowledgement": z.boolean().describe(
    "The value indicating whether to send synchronous acknowledgement.",
  ).nullish(),
  "acknowledgementControlNumberPrefix": z.string().describe(
    "The acknowledgement control number prefix.",
  ).nullish(),
  "acknowledgementControlNumberSuffix": z.string().describe(
    "The acknowledgement control number suffix.",
  ).nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().describe(
    "The acknowledgement control number lower bound.",
  ).nullish(),
  "acknowledgementControlNumberUpperBound": z.number().int().describe(
    "The acknowledgement control number upper bound.",
  ).nullish(),
  "rolloverAcknowledgementControlNumber": z.boolean().describe(
    "The value indicating whether to rollover acknowledgement control number.",
  ).nullish(),
});

const X12MessageFilter = z.looseObject({
  "messageFilterType": z.string().describe("The message filter type.")
    .nullish(),
});

const X12SecuritySettings = z.looseObject({
  "authorizationQualifier": z.string().describe("The authorization qualifier.")
    .nullish(),
  "authorizationValue": z.string().describe("The authorization value.")
    .nullish(),
  "securityQualifier": z.string().describe("The security qualifier.").nullish(),
  "passwordValue": z.string().describe("The password value.").nullish(),
});

const X12ProcessingSettings = z.looseObject({
  "maskSecurityInfo": z.boolean().describe(
    "The value indicating whether to mask security information.",
  ).nullish(),
  "convertImpliedDecimal": z.boolean().describe(
    "The value indicating whether to convert numerical type to implied decimal.",
  ).nullish(),
  "preserveInterchange": z.boolean().describe(
    "The value indicating whether to preserve interchange.",
  ).nullish(),
  "suspendInterchangeOnError": z.boolean().describe(
    "The value indicating whether to suspend interchange on error.",
  ).nullish(),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().describe(
    "The value indicating whether to create empty xml tags for trailing separators.",
  ).nullish(),
  "useDotAsDecimalSeparator": z.boolean().describe(
    "The value indicating whether to use dot as decimal separator.",
  ).nullish(),
});

const X12EnvelopeOverride = z.looseObject({
  "targetNamespace": z.string().describe(
    "The target namespace on which this envelope settings has to be applied.",
  ).nullish(),
  "protocolVersion": z.string().describe(
    "The protocol version on which this envelope settings has to be applied.",
  ).nullish(),
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ).nullish(),
  "responsibleAgencyCode": z.string().describe("The responsible agency code.")
    .nullish(),
  "headerVersion": z.string().describe("The header version.").nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "receiverApplicationId": z.string().describe("The receiver application id.")
    .nullish(),
  "functionalIdentifierCode": z.string().describe(
    "The functional identifier code.",
  ).nullish(),
  "dateFormat": z.string().describe("The date format.").nullish(),
  "timeFormat": z.string().describe("The time format.").nullish(),
});

const X12ValidationOverride = z.looseObject({
  "messageId": z.string().describe(
    "The message id on which the validation settings has to be applied.",
  ).nullish(),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to validate EDI types.",
  ).nullish(),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to validate XSD types.",
  ).nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ).nullish(),
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character Set.",
  ).nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ).nullish(),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy.",
  ).nullish(),
});

const X12MessageIdentifier = z.looseObject({
  "messageId": z.string().describe("The message id.").nullish(),
});

const X12SchemaReference = z.looseObject({
  "messageId": z.string().describe("The message id.").nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "schemaVersion": z.string().describe("The schema version.").nullish(),
  "schemaName": z.string().describe("The schema name.").nullish(),
});

const X12DelimiterOverrides = z.looseObject({
  "protocolVersion": z.string().describe("The protocol version.").nullish(),
  "messageId": z.string().describe("The message id.").nullish(),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ).nullish(),
  "componentSeparator": z.number().int().describe("The component separator.")
    .nullish(),
  "segmentTerminator": z.number().int().describe("The segment terminator.")
    .nullish(),
  "segmentTerminatorSuffix": z.string().describe(
    "The segment terminator suffix.",
  ).nullish(),
  "replaceCharacter": z.number().int().describe("The replacement character.")
    .nullish(),
  "replaceSeparatorsInPayload": z.boolean().describe(
    "The value indicating whether to replace separators in payload.",
  ).nullish(),
  "targetNamespace": z.string().describe(
    "The target namespace on which this delimiter settings has to be applied.",
  ).nullish(),
});

const X12ProtocolSettings = z.looseObject({
  "validationSettings": X12ValidationSettings.describe(
    "The X12 validation settings.",
  ).nullish(),
  "framingSettings": X12FramingSettings.describe("The X12 framing settings.")
    .nullish(),
  "envelopeSettings": X12EnvelopeSettings.describe("The X12 envelope settings.")
    .nullish(),
  "acknowledgementSettings": X12AcknowledgementSettings.describe(
    "The X12 acknowledgment settings.",
  ).nullish(),
  "messageFilter": X12MessageFilter.describe("The X12 message filter.")
    .nullish(),
  "securitySettings": X12SecuritySettings.describe("The X12 security settings.")
    .nullish(),
  "processingSettings": X12ProcessingSettings.describe(
    "The X12 processing settings.",
  ).nullish(),
  "envelopeOverrides": z.array(X12EnvelopeOverride).describe(
    "The X12 envelope override settings.",
  ).nullish(),
  "validationOverrides": z.array(X12ValidationOverride).describe(
    "The X12 validation override settings.",
  ).nullish(),
  "messageFilterList": z.array(X12MessageIdentifier).describe(
    "The X12 message filter list.",
  ).nullish(),
  "schemaReferences": z.array(X12SchemaReference).describe(
    "The X12 schema references.",
  ).nullish(),
  "x12DelimiterOverrides": z.array(X12DelimiterOverrides).describe(
    "The X12 delimiter override settings.",
  ).nullish(),
});

const X12OneWayAgreement = z.looseObject({
  "senderBusinessIdentity": BusinessIdentity.describe(
    "The sender business identity",
  ).nullish(),
  "receiverBusinessIdentity": BusinessIdentity.describe(
    "The receiver business identity",
  ).nullish(),
  "protocolSettings": X12ProtocolSettings.describe("The X12 protocol settings.")
    .nullish(),
});

const X12AgreementContent = z.looseObject({
  "receiveAgreement": X12OneWayAgreement.describe(
    "The X12 one-way receive agreement.",
  ).nullish(),
  "sendAgreement": X12OneWayAgreement.describe(
    "The X12 one-way send agreement.",
  ).nullish(),
});

const EdifactValidationSettings = z.looseObject({
  "validateCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character set in the message.",
  ).nullish(),
  "checkDuplicateInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate interchange control number.",
  ).nullish(),
  "interchangeControlNumberValidityDays": z.number().int().describe(
    "The validity period of interchange control number.",
  ).nullish(),
  "checkDuplicateGroupControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate group control number.",
  ).nullish(),
  "checkDuplicateTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to check for duplicate transaction set control number.",
  ).nullish(),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to Whether to validate EDI types.",
  ).nullish(),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to Whether to validate XSD types.",
  ).nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ).nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ).nullish(),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy.",
  ).nullish(),
});

const EdifactFramingSettings = z.looseObject({
  "serviceCodeListDirectoryVersion": z.string().describe(
    "The service code list directory version.",
  ).nullish(),
  "characterEncoding": z.string().describe("The character encoding.").nullish(),
  "protocolVersion": z.number().int().describe("The protocol version.")
    .nullish(),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ).nullish(),
  "componentSeparator": z.number().int().describe("The component separator.")
    .nullish(),
  "segmentTerminator": z.number().int().describe("The segment terminator.")
    .nullish(),
  "releaseIndicator": z.number().int().describe("The release indicator.")
    .nullish(),
  "repetitionSeparator": z.number().int().describe("The repetition separator.")
    .nullish(),
  "characterSet": z.string().describe("The EDIFACT frame setting characterSet.")
    .nullish(),
  "decimalPointIndicator": z.string().describe(
    "The EDIFACT frame setting decimal indicator.",
  ).nullish(),
  "segmentTerminatorSuffix": z.string().describe(
    "The EDIFACT frame setting segment terminator suffix.",
  ).nullish(),
});

const EdifactEnvelopeSettings = z.looseObject({
  "groupAssociationAssignedCode": z.string().describe(
    "The group association assigned code.",
  ).nullish(),
  "communicationAgreementId": z.string().describe(
    "The communication agreement id.",
  ).nullish(),
  "applyDelimiterStringAdvice": z.boolean().describe(
    "The value indicating whether to apply delimiter string advice.",
  ).nullish(),
  "createGroupingSegments": z.boolean().describe(
    "The value indicating whether to create grouping segments.",
  ).nullish(),
  "enableDefaultGroupHeaders": z.boolean().describe(
    "The value indicating whether to enable default group headers.",
  ).nullish(),
  "recipientReferencePasswordValue": z.string().describe(
    "The recipient reference password value.",
  ).nullish(),
  "recipientReferencePasswordQualifier": z.string().describe(
    "The recipient reference password qualifier.",
  ).nullish(),
  "applicationReferenceId": z.string().describe("The application reference id.")
    .nullish(),
  "processingPriorityCode": z.string().describe("The processing priority code.")
    .nullish(),
  "interchangeControlNumberLowerBound": z.number().int().describe(
    "The interchange control number lower bound.",
  ).nullish(),
  "interchangeControlNumberUpperBound": z.number().int().describe(
    "The interchange control number upper bound.",
  ).nullish(),
  "rolloverInterchangeControlNumber": z.boolean().describe(
    "The value indicating whether to rollover interchange control number.",
  ).nullish(),
  "interchangeControlNumberPrefix": z.string().describe(
    "The interchange control number prefix.",
  ).nullish(),
  "interchangeControlNumberSuffix": z.string().describe(
    "The interchange control number suffix.",
  ).nullish(),
  "senderReverseRoutingAddress": z.string().describe(
    "The sender reverse routing address.",
  ).nullish(),
  "receiverReverseRoutingAddress": z.string().describe(
    "The receiver reverse routing address.",
  ).nullish(),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "groupControllingAgencyCode": z.string().describe(
    "The group controlling agency code.",
  ).nullish(),
  "groupMessageVersion": z.string().describe("The group message version.")
    .nullish(),
  "groupMessageRelease": z.string().describe("The group message release.")
    .nullish(),
  "groupControlNumberLowerBound": z.number().int().describe(
    "The group control number lower bound.",
  ).nullish(),
  "groupControlNumberUpperBound": z.number().int().describe(
    "The group control number upper bound.",
  ).nullish(),
  "rolloverGroupControlNumber": z.boolean().describe(
    "The value indicating whether to rollover group control number.",
  ).nullish(),
  "groupControlNumberPrefix": z.string().describe(
    "The group control number prefix.",
  ).nullish(),
  "groupControlNumberSuffix": z.string().describe(
    "The group control number suffix.",
  ).nullish(),
  "groupApplicationReceiverQualifier": z.string().describe(
    "The group application receiver qualifier.",
  ).nullish(),
  "groupApplicationReceiverId": z.string().describe(
    "The group application receiver id.",
  ).nullish(),
  "groupApplicationSenderQualifier": z.string().describe(
    "The group application sender qualifier.",
  ).nullish(),
  "groupApplicationSenderId": z.string().describe(
    "The group application sender id.",
  ).nullish(),
  "groupApplicationPassword": z.string().meta({ sensitive: true }).describe(
    "The group application password.",
  ).nullish(),
  "overwriteExistingTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to overwrite existing transaction set control number.",
  ).nullish(),
  "transactionSetControlNumberPrefix": z.string().describe(
    "The transaction set control number prefix.",
  ).nullish(),
  "transactionSetControlNumberSuffix": z.string().describe(
    "The transaction set control number suffix.",
  ).nullish(),
  "transactionSetControlNumberLowerBound": z.number().int().describe(
    "The transaction set control number lower bound.",
  ).nullish(),
  "transactionSetControlNumberUpperBound": z.number().int().describe(
    "The transaction set control number upper bound.",
  ).nullish(),
  "rolloverTransactionSetControlNumber": z.boolean().describe(
    "The value indicating whether to rollover transaction set control number.",
  ).nullish(),
  "isTestInterchange": z.boolean().describe(
    "The value indicating whether the message is a test interchange.",
  ).nullish(),
  "senderInternalIdentification": z.string().describe(
    "The sender internal identification.",
  ).nullish(),
  "senderInternalSubIdentification": z.string().describe(
    "The sender internal sub identification.",
  ).nullish(),
  "receiverInternalIdentification": z.string().describe(
    "The receiver internal identification.",
  ).nullish(),
  "receiverInternalSubIdentification": z.string().describe(
    "The receiver internal sub identification.",
  ).nullish(),
});

const EdifactAcknowledgementSettings = z.looseObject({
  "needTechnicalAcknowledgement": z.boolean().describe(
    "The value indicating whether technical acknowledgement is needed.",
  ).nullish(),
  "batchTechnicalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch the technical acknowledgements.",
  ).nullish(),
  "needFunctionalAcknowledgement": z.boolean().describe(
    "The value indicating whether functional acknowledgement is needed.",
  ).nullish(),
  "batchFunctionalAcknowledgements": z.boolean().describe(
    "The value indicating whether to batch functional acknowledgements.",
  ).nullish(),
  "needLoopForValidMessages": z.boolean().describe(
    "The value indicating whether a loop is needed for valid messages.",
  ).nullish(),
  "sendSynchronousAcknowledgement": z.boolean().describe(
    "The value indicating whether to send synchronous acknowledgement.",
  ).nullish(),
  "acknowledgementControlNumberPrefix": z.string().describe(
    "The acknowledgement control number prefix.",
  ).nullish(),
  "acknowledgementControlNumberSuffix": z.string().describe(
    "The acknowledgement control number suffix.",
  ).nullish(),
  "acknowledgementControlNumberLowerBound": z.number().int().describe(
    "The acknowledgement control number lower bound.",
  ).nullish(),
  "acknowledgementControlNumberUpperBound": z.number().int().describe(
    "The acknowledgement control number upper bound.",
  ).nullish(),
  "rolloverAcknowledgementControlNumber": z.boolean().describe(
    "The value indicating whether to rollover acknowledgement control number.",
  ).nullish(),
});

const EdifactMessageFilter = z.looseObject({
  "messageFilterType": z.string().describe("The message filter type.")
    .nullish(),
});

const EdifactProcessingSettings = z.looseObject({
  "maskSecurityInfo": z.boolean().describe(
    "The value indicating whether to mask security information.",
  ).nullish(),
  "preserveInterchange": z.boolean().describe(
    "The value indicating whether to preserve interchange.",
  ).nullish(),
  "suspendInterchangeOnError": z.boolean().describe(
    "The value indicating whether to suspend interchange on error.",
  ).nullish(),
  "createEmptyXmlTagsForTrailingSeparators": z.boolean().describe(
    "The value indicating whether to create empty xml tags for trailing separators.",
  ).nullish(),
  "useDotAsDecimalSeparator": z.boolean().describe(
    "The value indicating whether to use dot as decimal separator.",
  ).nullish(),
});

const EdifactEnvelopeOverride = z.looseObject({
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ).nullish(),
  "messageVersion": z.string().describe(
    "The message version on which this envelope settings has to be applied.",
  ).nullish(),
  "messageRelease": z.string().describe(
    "The message release version on which this envelope settings has to be applied.",
  ).nullish(),
  "messageAssociationAssignedCode": z.string().describe(
    "The message association assigned code.",
  ).nullish(),
  "targetNamespace": z.string().describe(
    "The target namespace on which this envelope settings has to be applied.",
  ).nullish(),
  "functionalGroupId": z.string().describe("The functional group id.")
    .nullish(),
  "senderApplicationQualifier": z.string().describe(
    "The sender application qualifier.",
  ).nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "receiverApplicationQualifier": z.string().describe(
    "The receiver application qualifier.",
  ).nullish(),
  "receiverApplicationId": z.string().describe("The receiver application id.")
    .nullish(),
  "controllingAgencyCode": z.string().describe("The controlling agency code.")
    .nullish(),
  "groupHeaderMessageVersion": z.string().describe(
    "The group header message version.",
  ).nullish(),
  "groupHeaderMessageRelease": z.string().describe(
    "The group header message release.",
  ).nullish(),
  "associationAssignedCode": z.string().describe(
    "The association assigned code.",
  ).nullish(),
  "applicationPassword": z.string().meta({ sensitive: true }).describe(
    "The application password.",
  ).nullish(),
});

const EdifactMessageIdentifier = z.looseObject({
  "messageId": z.string().describe(
    "The message id on which this envelope settings has to be applied.",
  ).nullish(),
});

const EdifactSchemaReference = z.looseObject({
  "messageId": z.string().describe("The message id.").nullish(),
  "messageVersion": z.string().describe("The message version.").nullish(),
  "messageRelease": z.string().describe("The message release version.")
    .nullish(),
  "senderApplicationId": z.string().describe("The sender application id.")
    .nullish(),
  "senderApplicationQualifier": z.string().describe(
    "The sender application qualifier.",
  ).nullish(),
  "associationAssignedCode": z.string().describe(
    "The association assigned code.",
  ).nullish(),
  "schemaName": z.string().describe("The schema name.").nullish(),
});

const EdifactValidationOverride = z.looseObject({
  "messageId": z.string().describe(
    "The message id on which the validation settings has to be applied.",
  ).nullish(),
  "enforceCharacterSet": z.boolean().describe(
    "The value indicating whether to validate character Set.",
  ).nullish(),
  "validateEDITypes": z.boolean().describe(
    "The value indicating whether to validate EDI types.",
  ).nullish(),
  "validateXSDTypes": z.boolean().describe(
    "The value indicating whether to validate XSD types.",
  ).nullish(),
  "allowLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to allow leading and trailing spaces and zeroes.",
  ).nullish(),
  "trailingSeparatorPolicy": z.string().describe(
    "The trailing separator policy.",
  ).nullish(),
  "trimLeadingAndTrailingSpacesAndZeroes": z.boolean().describe(
    "The value indicating whether to trim leading and trailing spaces and zeroes.",
  ).nullish(),
});

const EdifactDelimiterOverride = z.looseObject({
  "messageId": z.string().describe("The message id.").nullish(),
  "messageVersion": z.string().describe("The message version.").nullish(),
  "messageRelease": z.string().describe("The message release.").nullish(),
  "dataElementSeparator": z.number().int().describe(
    "The data element separator.",
  ).nullish(),
  "componentSeparator": z.number().int().describe("The component separator.")
    .nullish(),
  "segmentTerminator": z.number().int().describe("The segment terminator.")
    .nullish(),
  "repetitionSeparator": z.number().int().describe("The repetition separator.")
    .nullish(),
  "segmentTerminatorSuffix": z.string().describe(
    "The segment terminator suffix.",
  ).nullish(),
  "decimalPointIndicator": z.string().describe("The decimal point indicator.")
    .nullish(),
  "releaseIndicator": z.number().int().describe("The release indicator.")
    .nullish(),
  "messageAssociationAssignedCode": z.string().describe(
    "The message association assigned code.",
  ).nullish(),
  "targetNamespace": z.string().describe(
    "The target namespace on which this delimiter settings has to be applied.",
  ).nullish(),
});

const EdifactProtocolSettings = z.looseObject({
  "validationSettings": EdifactValidationSettings.describe(
    "The EDIFACT validation settings.",
  ).nullish(),
  "framingSettings": EdifactFramingSettings.describe(
    "The EDIFACT framing settings.",
  ).nullish(),
  "envelopeSettings": EdifactEnvelopeSettings.describe(
    "The EDIFACT envelope settings.",
  ).nullish(),
  "acknowledgementSettings": EdifactAcknowledgementSettings.describe(
    "The EDIFACT acknowledgement settings.",
  ).nullish(),
  "messageFilter": EdifactMessageFilter.describe("The EDIFACT message filter.")
    .nullish(),
  "processingSettings": EdifactProcessingSettings.describe(
    "The EDIFACT processing Settings.",
  ).nullish(),
  "envelopeOverrides": z.array(EdifactEnvelopeOverride).describe(
    "The EDIFACT envelope override settings.",
  ).nullish(),
  "messageFilterList": z.array(EdifactMessageIdentifier).describe(
    "The EDIFACT message filter list.",
  ).nullish(),
  "schemaReferences": z.array(EdifactSchemaReference).describe(
    "The EDIFACT schema references.",
  ).nullish(),
  "validationOverrides": z.array(EdifactValidationOverride).describe(
    "The EDIFACT validation override settings.",
  ).nullish(),
  "edifactDelimiterOverrides": z.array(EdifactDelimiterOverride).describe(
    "The EDIFACT delimiter override settings.",
  ).nullish(),
});

const EdifactOneWayAgreement = z.looseObject({
  "senderBusinessIdentity": BusinessIdentity.describe(
    "The sender business identity",
  ).nullish(),
  "receiverBusinessIdentity": BusinessIdentity.describe(
    "The receiver business identity",
  ).nullish(),
  "protocolSettings": EdifactProtocolSettings.describe(
    "The EDIFACT protocol settings.",
  ).nullish(),
});

const EdifactAgreementContent = z.looseObject({
  "receiveAgreement": EdifactOneWayAgreement.describe(
    "The EDIFACT one-way receive agreement.",
  ).nullish(),
  "sendAgreement": EdifactOneWayAgreement.describe(
    "The EDIFACT one-way send agreement.",
  ).nullish(),
});

const AgreementContent = z.looseObject({
  "aS2": AS2AgreementContent.describe("The AS2 agreement content.").nullish(),
  "x12": X12AgreementContent.describe("The X12 agreement content.").nullish(),
  "edifact": EdifactAgreementContent.describe("The EDIFACT agreement content.")
    .nullish(),
});

const IntegrationAccountAgreementProperties = z.looseObject({
  "createdTime": z.string().describe("The created time.").nullish(),
  "changedTime": z.string().describe("The changed time.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "agreementType": z.string().describe("The agreement type.").nullish(),
  "hostPartner": z.string().describe(
    "The integration account partner that is set as host partner for this agreement.",
  ).nullish(),
  "guestPartner": z.string().describe(
    "The integration account partner that is set as guest partner for this agreement.",
  ).nullish(),
  "hostIdentity": BusinessIdentity.describe(
    "The business identity of the host partner.",
  ).nullish(),
  "guestIdentity": BusinessIdentity.describe(
    "The business identity of the guest partner.",
  ).nullish(),
  "content": AgreementContent.describe("The agreement content.").nullish(),
});

const IntegrationAccountAgreement = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountAgreementProperties.describe(
    "The integration account agreement properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationAccountAgreementPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-agreement (path parameter agreementName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountAgreementPropertiesInput.describe(
    "The integration account agreement properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/agreements. Registered at `@swamp/azure/logic/integration-account-agreement`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-agreement",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.Logic/integrationAccounts/agreements as last read from Azure",
      schema: IntegrationAccountAgreement,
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
        "A integration-account-agreement found by list, named from its ARM ID",
      schema: IntegrationAccountAgreement,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-account-agreement, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an integration account agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-agreement is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an integration account agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-agreement resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Options for filters include: AgreementType.",
        ).optional(),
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
    "listContentCallbackUrl": {
      description: "Get the content callback url.",
      arguments: z.object({
        "notAfter": z.string().describe("The expiry time.").nullish(),
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listContentCallbackUrl"],
          "listContentCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
