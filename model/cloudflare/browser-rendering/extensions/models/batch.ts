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

// Auto-generated extension model for @swamp/cloudflare/browser-rendering/batch
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Batch.
 *
 * Wraps the Cloudflare API as a swamp model so create, get, lookup,
 * adopt, update, delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  listAll,
  read,
  remove,
  storeDeleted,
  tryRead,
} from "./_lib/cloudflare.ts";

// Sensitive fields:
//   args "options.authenticate.password"
//   args "urls[].options.authenticate.password"

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  browser: z.enum(["kitesurf"]).describe(
    "Rendering backend for this batch job. Set to `kitesurf` to use Kitesurf (beta).",
  ).optional(),
  contentUse: z.enum(["reference", "full"]).optional(),
  crawlPurposes: z.array(z.enum(["search", "ai-input", "ai-train"])).describe(
    "List of crawl purposes to respect Content-Signal directives in robots.txt. Allowed values: 'search', 'ai-input', 'ai-train'. Learn more: https://contentsignals.org/. Default: ['search', 'ai-input', 'ai-train'].",
  ).optional(),
  formats: z.array(
    z.enum([
      "html",
      "markdown",
      "json",
      "links",
      "screenshot",
      "pdf",
      "scrape",
      "accessibilityTree",
    ]),
  ).describe("Formats to return for every URL.").optional(),
  maxAge: z.number().int().min(0).max(604800).describe(
    "Oldest cached result to accept, in seconds (0 to 604800). Default is 3600.",
  ).optional(),
  options: z.object({
    actionTimeout: z.number().max(120000).optional(),
    addScriptTag: z.array(z.object({
      content: z.string().optional(),
      id: z.string().optional(),
      type: z.string().optional(),
      url: z.string().optional(),
    })).optional(),
    addStyleTag: z.array(z.object({
      content: z.string().optional(),
      url: z.string().optional(),
    })).optional(),
    allowRequestPattern: z.array(z.string()).optional(),
    allowResourceTypes: z.array(
      z.enum([
        "document",
        "stylesheet",
        "image",
        "media",
        "font",
        "script",
        "texttrack",
        "xhr",
        "fetch",
        "prefetch",
        "eventsource",
        "websocket",
        "manifest",
        "signedexchange",
        "ping",
        "cspviolationreport",
        "preflight",
        "other",
      ]),
    ).optional(),
    authenticate: z.object({
      password: z.string().min(1).meta({ sensitive: true }),
      username: z.string().min(1),
    }).optional(),
    bestAttempt: z.boolean().optional(),
    cookies: z.array(z.object({
      domain: z.string().optional(),
      expires: z.number().optional(),
      httpOnly: z.boolean().optional(),
      name: z.string(),
      partitionKey: z.string().optional(),
      path: z.string().optional(),
      priority: z.enum(["Low", "Medium", "High"]).optional(),
      sameParty: z.boolean().optional(),
      sameSite: z.enum(["Strict", "Lax", "None"]).optional(),
      secure: z.boolean().optional(),
      sourcePort: z.number().optional(),
      sourceScheme: z.enum(["Unset", "NonSecure", "Secure"]).optional(),
      url: z.string().optional(),
      value: z.string(),
    })).optional(),
    elements: z.array(z.object({
      selector: z.string().min(1).max(500),
    })).optional(),
    emulateMediaType: z.string().optional(),
    gotoOptions: z.object({
      referer: z.string().optional(),
      referrerPolicy: z.string().optional(),
      timeout: z.number().max(60000).optional(),
      waitUntil: z.union([
        z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
        z.array(
          z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
        ),
      ]).optional(),
    }).optional(),
    interestingOnly: z.boolean().optional(),
    jsonOptions: z.object({
      custom_ai: z.array(z.object({
        authorization: z.string().optional(),
        model: z.string(),
      })).optional(),
      prompt: z.string().optional(),
      response_format: z.object({
        json_schema: z.record(z.string(), z.unknown()).optional(),
        type: z.string(),
      }).optional(),
    }).optional(),
    pdfOptions: z.object({
      displayHeaderFooter: z.boolean().optional(),
      footerTemplate: z.string().optional(),
      format: z.enum([
        "letter",
        "legal",
        "tabloid",
        "ledger",
        "a0",
        "a1",
        "a2",
        "a3",
        "a4",
        "a5",
        "a6",
      ]).optional(),
      headerTemplate: z.string().optional(),
      height: z.union([
        z.string(),
        z.number(),
      ]).optional(),
      landscape: z.boolean().optional(),
      margin: z.object({
        bottom: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        left: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        right: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        top: z.union([
          z.string(),
          z.number(),
        ]).optional(),
      }).optional(),
      omitBackground: z.boolean().optional(),
      outline: z.boolean().optional(),
      pageRanges: z.string().optional(),
      preferCSSPageSize: z.boolean().optional(),
      printBackground: z.boolean().optional(),
      scale: z.number().min(0.1).max(2).optional(),
      tagged: z.boolean().optional(),
      timeout: z.number().optional(),
      width: z.union([
        z.string(),
        z.number(),
      ]).optional(),
    }).optional(),
    rejectRequestPattern: z.array(z.string()).optional(),
    rejectResourceTypes: z.array(
      z.enum([
        "document",
        "stylesheet",
        "image",
        "media",
        "font",
        "script",
        "texttrack",
        "xhr",
        "fetch",
        "prefetch",
        "eventsource",
        "websocket",
        "manifest",
        "signedexchange",
        "ping",
        "cspviolationreport",
        "preflight",
        "other",
      ]),
    ).optional(),
    root: z.string().optional(),
    screenshotOptions: z.object({
      captureBeyondViewport: z.boolean().optional(),
      clip: z.object({
        height: z.number(),
        scale: z.number().optional(),
        width: z.number(),
        x: z.number(),
        y: z.number(),
      }).optional(),
      fromSurface: z.boolean().optional(),
      fullPage: z.boolean().optional(),
      omitBackground: z.boolean().optional(),
      optimizeForSpeed: z.boolean().optional(),
      quality: z.number().optional(),
      type: z.enum(["png", "jpeg", "webp"]).optional(),
    }).optional(),
    scrollPage: z.boolean().optional(),
    selector: z.string().optional(),
    setExtraHTTPHeaders: z.record(z.string(), z.unknown()).optional(),
    setJavaScriptEnabled: z.boolean().optional(),
    viewport: z.object({
      deviceScaleFactor: z.number().optional(),
      hasTouch: z.boolean().optional(),
      height: z.number(),
      isLandscape: z.boolean().optional(),
      isMobile: z.boolean().optional(),
      width: z.number(),
    }).optional(),
    waitForSelector: z.object({
      hidden: z.boolean().optional(),
      selector: z.string(),
      timeout: z.number().max(120000).optional(),
      visible: z.boolean().optional(),
    }).optional(),
    waitForTimeout: z.number().max(120000).optional(),
  }).describe("Format and page options shared by all URLs.").optional(),
  urls: z.array(z.object({
    id: z.string().min(1).max(256).optional(),
    maxAge: z.number().int().min(0).max(604800).optional(),
    options: z.object({
      actionTimeout: z.number().max(120000).optional(),
      addScriptTag: z.array(z.object({
        content: z.string().optional(),
        id: z.string().optional(),
        type: z.string().optional(),
        url: z.string().optional(),
      })).optional(),
      addStyleTag: z.array(z.object({
        content: z.string().optional(),
        url: z.string().optional(),
      })).optional(),
      allowRequestPattern: z.array(z.string()).optional(),
      allowResourceTypes: z.array(
        z.enum([
          "document",
          "stylesheet",
          "image",
          "media",
          "font",
          "script",
          "texttrack",
          "xhr",
          "fetch",
          "prefetch",
          "eventsource",
          "websocket",
          "manifest",
          "signedexchange",
          "ping",
          "cspviolationreport",
          "preflight",
          "other",
        ]),
      ).optional(),
      authenticate: z.object({
        password: z.string().min(1).meta({ sensitive: true }),
        username: z.string().min(1),
      }).optional(),
      bestAttempt: z.boolean().optional(),
      cookies: z.array(z.object({
        domain: z.string().optional(),
        expires: z.number().optional(),
        httpOnly: z.boolean().optional(),
        name: z.string(),
        partitionKey: z.string().optional(),
        path: z.string().optional(),
        priority: z.enum(["Low", "Medium", "High"]).optional(),
        sameParty: z.boolean().optional(),
        sameSite: z.enum(["Strict", "Lax", "None"]).optional(),
        secure: z.boolean().optional(),
        sourcePort: z.number().optional(),
        sourceScheme: z.enum(["Unset", "NonSecure", "Secure"]).optional(),
        url: z.string().optional(),
        value: z.string(),
      })).optional(),
      elements: z.array(z.object({
        selector: z.string().min(1).max(500),
      })).optional(),
      emulateMediaType: z.string().optional(),
      gotoOptions: z.object({
        referer: z.string().optional(),
        referrerPolicy: z.string().optional(),
        timeout: z.number().max(60000).optional(),
        waitUntil: z.union([
          z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
          z.array(
            z.enum([
              "load",
              "domcontentloaded",
              "networkidle0",
              "networkidle2",
            ]),
          ),
        ]).optional(),
      }).optional(),
      interestingOnly: z.boolean().optional(),
      jsonOptions: z.object({
        custom_ai: z.array(z.object({
          authorization: z.string().optional(),
          model: z.string(),
        })).optional(),
        prompt: z.string().optional(),
        response_format: z.object({
          json_schema: z.record(z.string(), z.unknown()).optional(),
          type: z.string(),
        }).optional(),
      }).optional(),
      pdfOptions: z.object({
        displayHeaderFooter: z.boolean().optional(),
        footerTemplate: z.string().optional(),
        format: z.enum([
          "letter",
          "legal",
          "tabloid",
          "ledger",
          "a0",
          "a1",
          "a2",
          "a3",
          "a4",
          "a5",
          "a6",
        ]).optional(),
        headerTemplate: z.string().optional(),
        height: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        landscape: z.boolean().optional(),
        margin: z.object({
          bottom: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          left: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          right: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          top: z.union([
            z.string(),
            z.number(),
          ]).optional(),
        }).optional(),
        omitBackground: z.boolean().optional(),
        outline: z.boolean().optional(),
        pageRanges: z.string().optional(),
        preferCSSPageSize: z.boolean().optional(),
        printBackground: z.boolean().optional(),
        scale: z.number().min(0.1).max(2).optional(),
        tagged: z.boolean().optional(),
        timeout: z.number().optional(),
        width: z.union([
          z.string(),
          z.number(),
        ]).optional(),
      }).optional(),
      rejectRequestPattern: z.array(z.string()).optional(),
      rejectResourceTypes: z.array(
        z.enum([
          "document",
          "stylesheet",
          "image",
          "media",
          "font",
          "script",
          "texttrack",
          "xhr",
          "fetch",
          "prefetch",
          "eventsource",
          "websocket",
          "manifest",
          "signedexchange",
          "ping",
          "cspviolationreport",
          "preflight",
          "other",
        ]),
      ).optional(),
      root: z.string().optional(),
      screenshotOptions: z.object({
        captureBeyondViewport: z.boolean().optional(),
        clip: z.object({
          height: z.number(),
          scale: z.number().optional(),
          width: z.number(),
          x: z.number(),
          y: z.number(),
        }).optional(),
        fromSurface: z.boolean().optional(),
        fullPage: z.boolean().optional(),
        omitBackground: z.boolean().optional(),
        optimizeForSpeed: z.boolean().optional(),
        quality: z.number().optional(),
        type: z.enum(["png", "jpeg", "webp"]).optional(),
      }).optional(),
      scrollPage: z.boolean().optional(),
      selector: z.string().optional(),
      setExtraHTTPHeaders: z.record(z.string(), z.unknown()).optional(),
      setJavaScriptEnabled: z.boolean().optional(),
      viewport: z.object({
        deviceScaleFactor: z.number().optional(),
        hasTouch: z.boolean().optional(),
        height: z.number(),
        isLandscape: z.boolean().optional(),
        isMobile: z.boolean().optional(),
        width: z.number(),
      }).optional(),
      waitForSelector: z.object({
        hidden: z.boolean().optional(),
        selector: z.string(),
        timeout: z.number().max(120000).optional(),
        visible: z.boolean().optional(),
      }).optional(),
      waitForTimeout: z.number().max(120000).optional(),
    }).optional(),
    url: z.string().min(1),
  })).describe("List of URLs to process.").optional(),
  apiToken: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API token; overrides the CLOUDFLARE_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API key for the legacy key+email auth path; overrides the CLOUDFLARE_API_KEY environment variable. Wire with a vault.get(...) expression. Requires email.",
  ).optional(),
  email: z.string().meta({ sensitive: true }).describe(
    "Cloudflare account email for the legacy key+email auth path; overrides the CLOUDFLARE_EMAIL environment variable. Requires apiKey.",
  ).optional(),
});

const ResourceSchema = z.object({
  browserSecondsUsed: z.number().optional(),
  cursor: z.string().optional(),
  deadlineAt: z.string().optional(),
  expiresAt: z.string().optional(),
  finished: z.number().optional(),
  formats: z.array(z.string()).optional(),
  id: z.string(),
  records: z.array(z.object({
    accessibilityTree: z.object({
      autocomplete: z.string().optional(),
      checked: z.union([
        z.boolean(),
        z.string(),
      ]).optional(),
      children: z.array(z.record(z.string(), z.unknown())).optional(),
      description: z.string().optional(),
      disabled: z.boolean().optional(),
      expanded: z.boolean().optional(),
      focused: z.boolean().optional(),
      haspopup: z.string().optional(),
      invalid: z.string().optional(),
      keyshortcuts: z.string().optional(),
      level: z.number().optional(),
      modal: z.boolean().optional(),
      multiline: z.boolean().optional(),
      multiselectable: z.boolean().optional(),
      name: z.string().optional(),
      orientation: z.string().optional(),
      pressed: z.union([
        z.boolean(),
        z.string(),
      ]).optional(),
      readonly: z.boolean().optional(),
      required: z.boolean().optional(),
      role: z.string().optional(),
      roledescription: z.string().optional(),
      selected: z.boolean().optional(),
      value: z.union([
        z.string(),
        z.number(),
      ]).optional(),
      valuemax: z.number().optional(),
      valuemin: z.number().optional(),
      valuetext: z.string().optional(),
    }).optional(),
    cacheHit: z.boolean().optional(),
    html: z.string().optional(),
    id: z.string().optional(),
    index: z.number().optional(),
    json: z.union([
      z.record(z.string(), z.unknown()),
      z.array(z.union([
        z.record(z.string(), z.unknown()),
        z.string(),
        z.number(),
        z.boolean(),
        z.array(z.string()),
      ])),
      z.string(),
    ]).optional(),
    links: z.array(z.string()).optional(),
    markdown: z.string().optional(),
    metadata: z.object({
      lastModified: z.string().optional(),
      "og:description": z.string().optional(),
      "og:image": z.string().optional(),
      "og:site_name": z.string().optional(),
      "og:title": z.string().optional(),
      "og:type": z.string().optional(),
      status: z.number().optional(),
      title: z.string().optional(),
      url: z.string().optional(),
    }).optional(),
    outcome: z.string().optional(),
    pdf: z.object({
      contentType: z.string().optional(),
      size: z.number().optional(),
    }).optional(),
    scrape: z.array(z.object({
      results: z.array(z.object({
        attributes: z.array(z.object({
          name: z.string().optional(),
          value: z.string().optional(),
        })).optional(),
        height: z.number().optional(),
        html: z.string().optional(),
        left: z.number().optional(),
        text: z.string().optional(),
        top: z.number().optional(),
        width: z.number().optional(),
      })).optional(),
      selector: z.string().optional(),
    })).optional(),
    screenshot: z.object({
      contentType: z.string().optional(),
      size: z.number().optional(),
    }).optional(),
    status: z.string().optional(),
    taskId: z.string().optional(),
    url: z.string().optional(),
  })).optional(),
  robots: z.array(z.object({
    origin: z.string().optional(),
    state: z.string().optional(),
    status: z.number().optional(),
  })).optional(),
  status: z.string().optional(),
  total: z.number().optional(),
  uniqueTasks: z.number().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  name: z.string().optional(),
  browser: z.enum(["kitesurf"]).optional(),
  contentUse: z.enum(["reference", "full"]).optional(),
  crawlPurposes: z.array(z.enum(["search", "ai-input", "ai-train"])).optional(),
  formats: z.array(
    z.enum([
      "html",
      "markdown",
      "json",
      "links",
      "screenshot",
      "pdf",
      "scrape",
      "accessibilityTree",
    ]),
  ).optional(),
  maxAge: z.number().int().min(0).max(604800).optional(),
  options: z.object({
    actionTimeout: z.number().max(120000).optional(),
    addScriptTag: z.array(z.object({
      content: z.string().optional(),
      id: z.string().optional(),
      type: z.string().optional(),
      url: z.string().optional(),
    })).optional(),
    addStyleTag: z.array(z.object({
      content: z.string().optional(),
      url: z.string().optional(),
    })).optional(),
    allowRequestPattern: z.array(z.string()).optional(),
    allowResourceTypes: z.array(
      z.enum([
        "document",
        "stylesheet",
        "image",
        "media",
        "font",
        "script",
        "texttrack",
        "xhr",
        "fetch",
        "prefetch",
        "eventsource",
        "websocket",
        "manifest",
        "signedexchange",
        "ping",
        "cspviolationreport",
        "preflight",
        "other",
      ]),
    ).optional(),
    authenticate: z.object({
      password: z.string().min(1).meta({ sensitive: true }),
      username: z.string().min(1),
    }).optional(),
    bestAttempt: z.boolean().optional(),
    cookies: z.array(z.object({
      domain: z.string().optional(),
      expires: z.number().optional(),
      httpOnly: z.boolean().optional(),
      name: z.string(),
      partitionKey: z.string().optional(),
      path: z.string().optional(),
      priority: z.enum(["Low", "Medium", "High"]).optional(),
      sameParty: z.boolean().optional(),
      sameSite: z.enum(["Strict", "Lax", "None"]).optional(),
      secure: z.boolean().optional(),
      sourcePort: z.number().optional(),
      sourceScheme: z.enum(["Unset", "NonSecure", "Secure"]).optional(),
      url: z.string().optional(),
      value: z.string(),
    })).optional(),
    elements: z.array(z.object({
      selector: z.string().min(1).max(500),
    })).optional(),
    emulateMediaType: z.string().optional(),
    gotoOptions: z.object({
      referer: z.string().optional(),
      referrerPolicy: z.string().optional(),
      timeout: z.number().max(60000).optional(),
      waitUntil: z.union([
        z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
        z.array(
          z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
        ),
      ]).optional(),
    }).optional(),
    interestingOnly: z.boolean().optional(),
    jsonOptions: z.object({
      custom_ai: z.array(z.object({
        authorization: z.string().optional(),
        model: z.string(),
      })).optional(),
      prompt: z.string().optional(),
      response_format: z.object({
        json_schema: z.record(z.string(), z.unknown()).optional(),
        type: z.string(),
      }).optional(),
    }).optional(),
    pdfOptions: z.object({
      displayHeaderFooter: z.boolean().optional(),
      footerTemplate: z.string().optional(),
      format: z.enum([
        "letter",
        "legal",
        "tabloid",
        "ledger",
        "a0",
        "a1",
        "a2",
        "a3",
        "a4",
        "a5",
        "a6",
      ]).optional(),
      headerTemplate: z.string().optional(),
      height: z.union([
        z.string(),
        z.number(),
      ]).optional(),
      landscape: z.boolean().optional(),
      margin: z.object({
        bottom: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        left: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        right: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        top: z.union([
          z.string(),
          z.number(),
        ]).optional(),
      }).optional(),
      omitBackground: z.boolean().optional(),
      outline: z.boolean().optional(),
      pageRanges: z.string().optional(),
      preferCSSPageSize: z.boolean().optional(),
      printBackground: z.boolean().optional(),
      scale: z.number().min(0.1).max(2).optional(),
      tagged: z.boolean().optional(),
      timeout: z.number().optional(),
      width: z.union([
        z.string(),
        z.number(),
      ]).optional(),
    }).optional(),
    rejectRequestPattern: z.array(z.string()).optional(),
    rejectResourceTypes: z.array(
      z.enum([
        "document",
        "stylesheet",
        "image",
        "media",
        "font",
        "script",
        "texttrack",
        "xhr",
        "fetch",
        "prefetch",
        "eventsource",
        "websocket",
        "manifest",
        "signedexchange",
        "ping",
        "cspviolationreport",
        "preflight",
        "other",
      ]),
    ).optional(),
    root: z.string().optional(),
    screenshotOptions: z.object({
      captureBeyondViewport: z.boolean().optional(),
      clip: z.object({
        height: z.number(),
        scale: z.number().optional(),
        width: z.number(),
        x: z.number(),
        y: z.number(),
      }).optional(),
      fromSurface: z.boolean().optional(),
      fullPage: z.boolean().optional(),
      omitBackground: z.boolean().optional(),
      optimizeForSpeed: z.boolean().optional(),
      quality: z.number().optional(),
      type: z.enum(["png", "jpeg", "webp"]).optional(),
    }).optional(),
    scrollPage: z.boolean().optional(),
    selector: z.string().optional(),
    setExtraHTTPHeaders: z.record(z.string(), z.unknown()).optional(),
    setJavaScriptEnabled: z.boolean().optional(),
    viewport: z.object({
      deviceScaleFactor: z.number().optional(),
      hasTouch: z.boolean().optional(),
      height: z.number(),
      isLandscape: z.boolean().optional(),
      isMobile: z.boolean().optional(),
      width: z.number(),
    }).optional(),
    waitForSelector: z.object({
      hidden: z.boolean().optional(),
      selector: z.string(),
      timeout: z.number().max(120000).optional(),
      visible: z.boolean().optional(),
    }).optional(),
    waitForTimeout: z.number().max(120000).optional(),
  }).optional(),
  urls: z.array(z.object({
    id: z.string().min(1).max(256).optional(),
    maxAge: z.number().int().min(0).max(604800).optional(),
    options: z.object({
      actionTimeout: z.number().max(120000).optional(),
      addScriptTag: z.array(z.object({
        content: z.string().optional(),
        id: z.string().optional(),
        type: z.string().optional(),
        url: z.string().optional(),
      })).optional(),
      addStyleTag: z.array(z.object({
        content: z.string().optional(),
        url: z.string().optional(),
      })).optional(),
      allowRequestPattern: z.array(z.string()).optional(),
      allowResourceTypes: z.array(
        z.enum([
          "document",
          "stylesheet",
          "image",
          "media",
          "font",
          "script",
          "texttrack",
          "xhr",
          "fetch",
          "prefetch",
          "eventsource",
          "websocket",
          "manifest",
          "signedexchange",
          "ping",
          "cspviolationreport",
          "preflight",
          "other",
        ]),
      ).optional(),
      authenticate: z.object({
        password: z.string().min(1).meta({ sensitive: true }),
        username: z.string().min(1),
      }).optional(),
      bestAttempt: z.boolean().optional(),
      cookies: z.array(z.object({
        domain: z.string().optional(),
        expires: z.number().optional(),
        httpOnly: z.boolean().optional(),
        name: z.string(),
        partitionKey: z.string().optional(),
        path: z.string().optional(),
        priority: z.enum(["Low", "Medium", "High"]).optional(),
        sameParty: z.boolean().optional(),
        sameSite: z.enum(["Strict", "Lax", "None"]).optional(),
        secure: z.boolean().optional(),
        sourcePort: z.number().optional(),
        sourceScheme: z.enum(["Unset", "NonSecure", "Secure"]).optional(),
        url: z.string().optional(),
        value: z.string(),
      })).optional(),
      elements: z.array(z.object({
        selector: z.string().min(1).max(500),
      })).optional(),
      emulateMediaType: z.string().optional(),
      gotoOptions: z.object({
        referer: z.string().optional(),
        referrerPolicy: z.string().optional(),
        timeout: z.number().max(60000).optional(),
        waitUntil: z.union([
          z.enum(["load", "domcontentloaded", "networkidle0", "networkidle2"]),
          z.array(
            z.enum([
              "load",
              "domcontentloaded",
              "networkidle0",
              "networkidle2",
            ]),
          ),
        ]).optional(),
      }).optional(),
      interestingOnly: z.boolean().optional(),
      jsonOptions: z.object({
        custom_ai: z.array(z.object({
          authorization: z.string().optional(),
          model: z.string(),
        })).optional(),
        prompt: z.string().optional(),
        response_format: z.object({
          json_schema: z.record(z.string(), z.unknown()).optional(),
          type: z.string(),
        }).optional(),
      }).optional(),
      pdfOptions: z.object({
        displayHeaderFooter: z.boolean().optional(),
        footerTemplate: z.string().optional(),
        format: z.enum([
          "letter",
          "legal",
          "tabloid",
          "ledger",
          "a0",
          "a1",
          "a2",
          "a3",
          "a4",
          "a5",
          "a6",
        ]).optional(),
        headerTemplate: z.string().optional(),
        height: z.union([
          z.string(),
          z.number(),
        ]).optional(),
        landscape: z.boolean().optional(),
        margin: z.object({
          bottom: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          left: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          right: z.union([
            z.string(),
            z.number(),
          ]).optional(),
          top: z.union([
            z.string(),
            z.number(),
          ]).optional(),
        }).optional(),
        omitBackground: z.boolean().optional(),
        outline: z.boolean().optional(),
        pageRanges: z.string().optional(),
        preferCSSPageSize: z.boolean().optional(),
        printBackground: z.boolean().optional(),
        scale: z.number().min(0.1).max(2).optional(),
        tagged: z.boolean().optional(),
        timeout: z.number().optional(),
        width: z.union([
          z.string(),
          z.number(),
        ]).optional(),
      }).optional(),
      rejectRequestPattern: z.array(z.string()).optional(),
      rejectResourceTypes: z.array(
        z.enum([
          "document",
          "stylesheet",
          "image",
          "media",
          "font",
          "script",
          "texttrack",
          "xhr",
          "fetch",
          "prefetch",
          "eventsource",
          "websocket",
          "manifest",
          "signedexchange",
          "ping",
          "cspviolationreport",
          "preflight",
          "other",
        ]),
      ).optional(),
      root: z.string().optional(),
      screenshotOptions: z.object({
        captureBeyondViewport: z.boolean().optional(),
        clip: z.object({
          height: z.number(),
          scale: z.number().optional(),
          width: z.number(),
          x: z.number(),
          y: z.number(),
        }).optional(),
        fromSurface: z.boolean().optional(),
        fullPage: z.boolean().optional(),
        omitBackground: z.boolean().optional(),
        optimizeForSpeed: z.boolean().optional(),
        quality: z.number().optional(),
        type: z.enum(["png", "jpeg", "webp"]).optional(),
      }).optional(),
      scrollPage: z.boolean().optional(),
      selector: z.string().optional(),
      setExtraHTTPHeaders: z.record(z.string(), z.unknown()).optional(),
      setJavaScriptEnabled: z.boolean().optional(),
      viewport: z.object({
        deviceScaleFactor: z.number().optional(),
        hasTouch: z.boolean().optional(),
        height: z.number(),
        isLandscape: z.boolean().optional(),
        isMobile: z.boolean().optional(),
        width: z.number(),
      }).optional(),
      waitForSelector: z.object({
        hidden: z.boolean().optional(),
        selector: z.string(),
        timeout: z.number().max(120000).optional(),
        visible: z.boolean().optional(),
      }).optional(),
      waitForTimeout: z.number().max(120000).optional(),
    }).optional(),
    url: z.string().min(1),
  })).optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Batch. Registered at `@swamp/cloudflare/browser-rendering/batch`. */
export const model = {
  type: "@swamp/cloudflare/browser-rendering/batch",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Batch resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    lookupResult: {
      description: "Outcome of the most recent lookup",
      schema: z.object({
        found: z.boolean(),
        filters: z.record(z.string(), z.string()),
        id: z.string().optional(),
      }),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Batch",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["formats", "urls"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const body: Record<string, unknown> = {};
        if (g.browser !== undefined) body.browser = g.browser;
        if (g.contentUse !== undefined) body.contentUse = g.contentUse;
        if (g.crawlPurposes !== undefined) body.crawlPurposes = g.crawlPurposes;
        if (g.formats !== undefined) body.formats = g.formats;
        if (g.maxAge !== undefined) body.maxAge = g.maxAge;
        if (g.options !== undefined) body.options = g.options;
        if (g.urls !== undefined) body.urls = g.urls;
        const result = await create(endpoint, body, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a Batch",
      arguments: z.object({ id: z.string().describe("The ID of the Batch") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? args.id).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    lookup: {
      description:
        "Look up an existing Batch by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const filters: [string, string][] = [];
        if (g.browser !== undefined) {
          filters.push(["browser", String(g.browser)]);
        }
        if (g.contentUse !== undefined) {
          filters.push(["contentUse", String(g.contentUse)]);
        }
        if (g.maxAge !== undefined) filters.push(["maxAge", String(g.maxAge)]);
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(endpoint, "none", undefined, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        });
        const matches = items.filter((item) => {
          for (const [key, val] of filters) {
            if (String((item as Record<string, unknown>)[key]) !== val) {
              return false;
            }
          }
          return true;
        });
        const resultName = `lookup-${
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "")
        }`;
        if (matches.length === 0) {
          if (args.allowMissing) {
            const missHandle = await context.writeResource(
              "lookupResult",
              resultName,
              { found: false, filters: Object.fromEntries(filters) },
            );
            return { dataHandles: [missHandle] };
          }
          const filterDesc = filters.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(`No batch found matching filters: ${filterDesc}`);
        }
        if (matches.length > 1) {
          const filterDesc = filters.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(
            `Expected exactly 1 match, found ${matches.length} for filters: ${filterDesc}`,
          );
        }
        const result = matches[0] as ResourceData;
        const instanceName =
          (g.name?.toString() ?? result.id?.toString() ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        const resultHandle = await context.writeResource(
          "lookupResult",
          resultName,
          {
            found: true,
            filters: Object.fromEntries(filters),
            id: result.id?.toString(),
          },
        );
        return { dataHandles: [handle, resultHandle] };
      },
    },
    adopt: {
      description: "Import an existing Batch by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Batch to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName =
          (result.name?.toString() ?? g.name?.toString() ?? args.id).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the Batch",
      arguments: z.object({ id: z.string().describe("The ID of the Batch") }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const { existed } = await remove(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        });
        const instanceName = (context.globalArgs.name?.toString() ?? args.id)
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.id,
          idField: "id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync Batch state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Batch by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id +
          "/browser-rendering/batch";
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create, get, or list first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        if (!existing.id) {
          throw new Error("Stored state has no id - cannot sync");
        }
        const result = await tryRead(endpoint, existing.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData | null;
        if (result) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        }
        const handle = await context.writeResource("state", instanceName, {
          id: existing.id,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
