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

// Auto-generated extension model for @swamp/cloudflare/alerting/policies
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Policies.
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
  update,
} from "./_lib/cloudflare.ts";

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  alert_interval: z.string().describe(
    "Optional specification of how often to re-alert from the same incident, not support on all alert types.",
  ).optional(),
  alert_type: z.enum([
    "abuse_report_alert",
    "access_custom_certificate_expiration_type",
    "advanced_ddos_attack_l4_alert",
    "advanced_ddos_attack_l7_alert",
    "advanced_http_alert_error",
    "attack_lifecycle",
    "bgp_advertisement_change",
    "bgp_hijack_notification",
    "billing_budget_alert",
    "billing_usage_alert",
    "block_notification_block_removed",
    "block_notification_new_block",
    "block_notification_review_rejected",
    "bot_traffic_basic_alert",
    "brand_protection_alert",
    "brand_protection_digest",
    "casb_weekly_digest",
    "clickhouse_alert_fw_anomaly",
    "clickhouse_alert_fw_ent_anomaly",
    "closed_port_scan_alert",
    "cloudforce_one_request_notification",
    "cmd_managed_defense_notification",
    "cni_maintenance_notification",
    "containers_security_alert",
    "custom_analytics",
    "custom_bot_detection_alert",
    "custom_ssl_certificate_event_type",
    "dedicated_ssl_certificate_event_type",
    "device_connectivity_anomaly_alert",
    "dex_device_connectivity_alert",
    "dex_synthetic_test_availability_alert",
    "dex_synthetic_test_latency_alert",
    "dos_attack_l4",
    "dos_attack_l7",
    "executive_communications",
    "expiring_service_token_alert",
    "failing_logpush_job_disabled_alert",
    "fbm_auto_advertisement",
    "fbm_dosd_attack",
    "fbm_volumetric_attack",
    "health_check_status_notification",
    "hostname_aop_custom_certificate_expiration_type",
    "http_alert_edge_error",
    "http_alert_origin_error",
    "image_notification",
    "image_resizing_notification",
    "incident_alert",
    "leaked_service_token_alert",
    "load_balancing_health_alert",
    "load_balancing_pool_enablement_alert",
    "log_explorer_ingest_rate_limit",
    "log_explorer_scheduled_query_results_alert",
    "logo_match_alert",
    "magic_endpoint_healthcheck_alert",
    "magic_tunnel_health_check_event",
    "magic_wan_tunnel_health",
    "maintenance_event_notification",
    "mtls_certificate_store_certificate_expiration_type",
    "open_port_scan_alert",
    "pages_event_alert",
    "radar_notification",
    "real_origin_monitoring",
    "scriptmonitor_alert_new_code_change_detections",
    "scriptmonitor_alert_new_hosts",
    "scriptmonitor_alert_new_malicious_hosts",
    "scriptmonitor_alert_new_malicious_scripts",
    "scriptmonitor_alert_new_malicious_url",
    "scriptmonitor_alert_new_max_length_resource_url",
    "scriptmonitor_alert_new_resources",
    "secondary_dns_all_primaries_failing",
    "secondary_dns_primaries_failing",
    "secondary_dns_warning",
    "secondary_dns_zone_successfully_updated",
    "secondary_dns_zone_validation_warning",
    "security_insights_alert",
    "sentinel_alert",
    "stakeout_credential_leak_alert",
    "stakeout_saved_query_daily_digest_alert",
    "stakeout_saved_query_immediate_alert",
    "stream_live_notifications",
    "synthetic_test_latency_alert",
    "synthetic_test_low_availability_alert",
    "traffic_anomalies_alert",
    "tunnel_health_event",
    "tunnel_update_event",
    "universal_ssl_event_type",
    "web_analytics_metrics_update",
    "workers_for_platforms_security_alert",
    "workers_observability_alert",
    "workers_observability_real_time_issue",
    "zone_aop_custom_certificate_expiration_type",
  ]).describe(
    "Refers to which event will trigger a Notification dispatch. You can use the endpoint to get available alert types which then will give you a list of possible values. This enum lists every alert type, not the ones a given account can create, since some types depend on entitlements or account type. To get the alert types an account can create, call `GET /accounts/{account_id}/alerting/v3/available_alerts`.",
  ).optional(),
  description: z.string().describe(
    "Optional description for the Notification policy.",
  ).optional(),
  enabled: z.boolean().describe(
    "Whether or not the Notification policy is enabled.",
  ).optional(),
  filters: z.object({
    actions: z.array(z.string()).optional(),
    affected_asns: z.array(z.string()).optional(),
    affected_components: z.array(z.string()).optional(),
    affected_locations: z.array(z.string()).optional(),
    airport_code: z.array(z.string()).optional(),
    alert_trigger_preferences: z.array(z.string()).optional(),
    alert_trigger_preferences_long_window: z.array(z.string()).optional(),
    alert_trigger_preferences_minimum_threshold: z.array(z.string()).optional(),
    alert_trigger_preferences_operator: z.array(
      z.enum(["<", ">", "<=", ">=", "==", "!="]),
    ).optional(),
    alert_trigger_preferences_short_window: z.array(z.string()).optional(),
    alert_trigger_preferences_value: z.array(z.string()).optional(),
    check_id: z.array(z.string()).optional(),
    enabled: z.array(z.string()).optional(),
    environment: z.array(z.string()).optional(),
    event: z.array(z.string()).optional(),
    event_source: z.array(z.string()).optional(),
    event_type: z.array(z.string()).optional(),
    execution_interval: z.array(z.string()).optional(),
    group_by: z.array(z.string()).optional(),
    health_check_id: z.array(z.string()).optional(),
    incident_impact: z.array(
      z.enum([
        "INCIDENT_IMPACT_NONE",
        "INCIDENT_IMPACT_MINOR",
        "INCIDENT_IMPACT_MAJOR",
        "INCIDENT_IMPACT_CRITICAL",
      ]),
    ).optional(),
    input_id: z.array(z.string()).optional(),
    insight_class: z.array(z.string()).optional(),
    limit: z.array(z.string()).optional(),
    logo_tag: z.array(z.string()).optional(),
    megabits_per_second: z.array(z.string()).optional(),
    new_health: z.array(z.string()).optional(),
    new_status: z.array(z.string()).optional(),
    packets_per_second: z.array(z.string()).optional(),
    pool_id: z.array(z.string()).optional(),
    pop_names: z.array(z.string()).optional(),
    product: z.array(z.string()).optional(),
    project_id: z.array(z.string()).optional(),
    protocol: z.array(z.string()).optional(),
    query_id: z.array(z.string()).optional(),
    query_tag: z.array(z.string()).optional(),
    requests_per_second: z.array(z.string()).optional(),
    selectors: z.array(z.string()).optional(),
    services: z.array(z.string()).optional(),
    slo: z.array(z.string()).optional(),
    source: z.array(z.enum(["workers_analytics_engine", "sql_api"])).optional(),
    status: z.array(z.string()).optional(),
    target_hostname: z.array(z.string()).optional(),
    target_ip: z.array(z.string()).optional(),
    target_zone_name: z.array(z.string()).optional(),
    token_id: z.array(z.string().min(1).regex(new RegExp("\\S"))).optional(),
    total_spend_dollars: z.array(z.string()).optional(),
    traffic_exclusions: z.array(z.enum(["security_events"])).optional(),
    tunnel_id: z.array(z.string()).optional(),
    tunnel_name: z.array(z.string()).optional(),
    type: z.array(z.string()).optional(),
    where: z.array(z.string()).optional(),
    zones: z.array(z.string()).optional(),
  }).describe(
    "Optional filters that allow you to be alerted only on a subset of events for that alert type based on some criteria. This is only available for select alert types. See alert type documentation for more details.",
  ).optional(),
  mechanisms: z.object({
    email: z.array(z.object({
      id: z.string().optional(),
    })).optional(),
    pagerduty: z.array(z.object({
      id: z.string().max(32).optional(),
    })).optional(),
    webhooks: z.array(z.object({
      id: z.string().max(32).optional(),
    })).optional(),
  }).describe(
    "List of IDs that will be used when dispatching a notification. IDs for email type will be the email address.",
  ).optional(),
  name: z.string().describe("Name of the policy.").optional(),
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
  alert_interval: z.string().optional(),
  alert_type: z.string().optional(),
  created: z.string().optional(),
  description: z.string().optional(),
  enabled: z.boolean().optional(),
  filters: z.object({
    actions: z.array(z.string()).optional(),
    affected_asns: z.array(z.string()).optional(),
    affected_components: z.array(z.string()).optional(),
    affected_locations: z.array(z.string()).optional(),
    airport_code: z.array(z.string()).optional(),
    alert_trigger_preferences: z.array(z.string()).optional(),
    alert_trigger_preferences_long_window: z.array(z.string()).optional(),
    alert_trigger_preferences_minimum_threshold: z.array(z.string()).optional(),
    alert_trigger_preferences_operator: z.array(z.string()).optional(),
    alert_trigger_preferences_short_window: z.array(z.string()).optional(),
    alert_trigger_preferences_value: z.array(z.string()).optional(),
    check_id: z.array(z.string()).optional(),
    enabled: z.array(z.string()).optional(),
    environment: z.array(z.string()).optional(),
    event: z.array(z.string()).optional(),
    event_source: z.array(z.string()).optional(),
    event_type: z.array(z.string()).optional(),
    execution_interval: z.array(z.string()).optional(),
    group_by: z.array(z.string()).optional(),
    health_check_id: z.array(z.string()).optional(),
    incident_impact: z.array(z.string()).optional(),
    input_id: z.array(z.string()).optional(),
    insight_class: z.array(z.string()).optional(),
    limit: z.array(z.string()).optional(),
    logo_tag: z.array(z.string()).optional(),
    megabits_per_second: z.array(z.string()).optional(),
    new_health: z.array(z.string()).optional(),
    new_status: z.array(z.string()).optional(),
    packets_per_second: z.array(z.string()).optional(),
    pool_id: z.array(z.string()).optional(),
    pop_names: z.array(z.string()).optional(),
    product: z.array(z.string()).optional(),
    project_id: z.array(z.string()).optional(),
    protocol: z.array(z.string()).optional(),
    query_id: z.array(z.string()).optional(),
    query_tag: z.array(z.string()).optional(),
    requests_per_second: z.array(z.string()).optional(),
    selectors: z.array(z.string()).optional(),
    services: z.array(z.string()).optional(),
    slo: z.array(z.string()).optional(),
    source: z.array(z.string()).optional(),
    status: z.array(z.string()).optional(),
    target_hostname: z.array(z.string()).optional(),
    target_ip: z.array(z.string()).optional(),
    target_zone_name: z.array(z.string()).optional(),
    token_id: z.array(z.string()).optional(),
    total_spend_dollars: z.array(z.string()).optional(),
    traffic_exclusions: z.array(z.string()).optional(),
    tunnel_id: z.array(z.string()).optional(),
    tunnel_name: z.array(z.string()).optional(),
    type: z.array(z.string()).optional(),
    where: z.array(z.string()).optional(),
    zones: z.array(z.string()).optional(),
  }).optional(),
  id: z.string(),
  mechanisms: z.object({
    email: z.array(z.object({
      id: z.string().optional(),
    })).optional(),
    pagerduty: z.array(z.object({
      id: z.string().optional(),
    })).optional(),
    webhooks: z.array(z.object({
      id: z.string().optional(),
    })).optional(),
  }).optional(),
  modified: z.string().optional(),
  name: z.string().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  alert_interval: z.string().optional(),
  alert_type: z.enum([
    "abuse_report_alert",
    "access_custom_certificate_expiration_type",
    "advanced_ddos_attack_l4_alert",
    "advanced_ddos_attack_l7_alert",
    "advanced_http_alert_error",
    "attack_lifecycle",
    "bgp_advertisement_change",
    "bgp_hijack_notification",
    "billing_budget_alert",
    "billing_usage_alert",
    "block_notification_block_removed",
    "block_notification_new_block",
    "block_notification_review_rejected",
    "bot_traffic_basic_alert",
    "brand_protection_alert",
    "brand_protection_digest",
    "casb_weekly_digest",
    "clickhouse_alert_fw_anomaly",
    "clickhouse_alert_fw_ent_anomaly",
    "closed_port_scan_alert",
    "cloudforce_one_request_notification",
    "cmd_managed_defense_notification",
    "cni_maintenance_notification",
    "containers_security_alert",
    "custom_analytics",
    "custom_bot_detection_alert",
    "custom_ssl_certificate_event_type",
    "dedicated_ssl_certificate_event_type",
    "device_connectivity_anomaly_alert",
    "dex_device_connectivity_alert",
    "dex_synthetic_test_availability_alert",
    "dex_synthetic_test_latency_alert",
    "dos_attack_l4",
    "dos_attack_l7",
    "executive_communications",
    "expiring_service_token_alert",
    "failing_logpush_job_disabled_alert",
    "fbm_auto_advertisement",
    "fbm_dosd_attack",
    "fbm_volumetric_attack",
    "health_check_status_notification",
    "hostname_aop_custom_certificate_expiration_type",
    "http_alert_edge_error",
    "http_alert_origin_error",
    "image_notification",
    "image_resizing_notification",
    "incident_alert",
    "leaked_service_token_alert",
    "load_balancing_health_alert",
    "load_balancing_pool_enablement_alert",
    "log_explorer_ingest_rate_limit",
    "log_explorer_scheduled_query_results_alert",
    "logo_match_alert",
    "magic_endpoint_healthcheck_alert",
    "magic_tunnel_health_check_event",
    "magic_wan_tunnel_health",
    "maintenance_event_notification",
    "mtls_certificate_store_certificate_expiration_type",
    "open_port_scan_alert",
    "pages_event_alert",
    "radar_notification",
    "real_origin_monitoring",
    "scriptmonitor_alert_new_code_change_detections",
    "scriptmonitor_alert_new_hosts",
    "scriptmonitor_alert_new_malicious_hosts",
    "scriptmonitor_alert_new_malicious_scripts",
    "scriptmonitor_alert_new_malicious_url",
    "scriptmonitor_alert_new_max_length_resource_url",
    "scriptmonitor_alert_new_resources",
    "secondary_dns_all_primaries_failing",
    "secondary_dns_primaries_failing",
    "secondary_dns_warning",
    "secondary_dns_zone_successfully_updated",
    "secondary_dns_zone_validation_warning",
    "security_insights_alert",
    "sentinel_alert",
    "stakeout_credential_leak_alert",
    "stakeout_saved_query_daily_digest_alert",
    "stakeout_saved_query_immediate_alert",
    "stream_live_notifications",
    "synthetic_test_latency_alert",
    "synthetic_test_low_availability_alert",
    "traffic_anomalies_alert",
    "tunnel_health_event",
    "tunnel_update_event",
    "universal_ssl_event_type",
    "web_analytics_metrics_update",
    "workers_for_platforms_security_alert",
    "workers_observability_alert",
    "workers_observability_real_time_issue",
    "zone_aop_custom_certificate_expiration_type",
  ]).optional(),
  description: z.string().optional(),
  enabled: z.boolean().optional(),
  filters: z.object({
    actions: z.array(z.string()).optional(),
    affected_asns: z.array(z.string()).optional(),
    affected_components: z.array(z.string()).optional(),
    affected_locations: z.array(z.string()).optional(),
    airport_code: z.array(z.string()).optional(),
    alert_trigger_preferences: z.array(z.string()).optional(),
    alert_trigger_preferences_long_window: z.array(z.string()).optional(),
    alert_trigger_preferences_minimum_threshold: z.array(z.string()).optional(),
    alert_trigger_preferences_operator: z.array(
      z.enum(["<", ">", "<=", ">=", "==", "!="]),
    ).optional(),
    alert_trigger_preferences_short_window: z.array(z.string()).optional(),
    alert_trigger_preferences_value: z.array(z.string()).optional(),
    check_id: z.array(z.string()).optional(),
    enabled: z.array(z.string()).optional(),
    environment: z.array(z.string()).optional(),
    event: z.array(z.string()).optional(),
    event_source: z.array(z.string()).optional(),
    event_type: z.array(z.string()).optional(),
    execution_interval: z.array(z.string()).optional(),
    group_by: z.array(z.string()).optional(),
    health_check_id: z.array(z.string()).optional(),
    incident_impact: z.array(
      z.enum([
        "INCIDENT_IMPACT_NONE",
        "INCIDENT_IMPACT_MINOR",
        "INCIDENT_IMPACT_MAJOR",
        "INCIDENT_IMPACT_CRITICAL",
      ]),
    ).optional(),
    input_id: z.array(z.string()).optional(),
    insight_class: z.array(z.string()).optional(),
    limit: z.array(z.string()).optional(),
    logo_tag: z.array(z.string()).optional(),
    megabits_per_second: z.array(z.string()).optional(),
    new_health: z.array(z.string()).optional(),
    new_status: z.array(z.string()).optional(),
    packets_per_second: z.array(z.string()).optional(),
    pool_id: z.array(z.string()).optional(),
    pop_names: z.array(z.string()).optional(),
    product: z.array(z.string()).optional(),
    project_id: z.array(z.string()).optional(),
    protocol: z.array(z.string()).optional(),
    query_id: z.array(z.string()).optional(),
    query_tag: z.array(z.string()).optional(),
    requests_per_second: z.array(z.string()).optional(),
    selectors: z.array(z.string()).optional(),
    services: z.array(z.string()).optional(),
    slo: z.array(z.string()).optional(),
    source: z.array(z.enum(["workers_analytics_engine", "sql_api"])).optional(),
    status: z.array(z.string()).optional(),
    target_hostname: z.array(z.string()).optional(),
    target_ip: z.array(z.string()).optional(),
    target_zone_name: z.array(z.string()).optional(),
    token_id: z.array(z.string().min(1).regex(new RegExp("\\S"))).optional(),
    total_spend_dollars: z.array(z.string()).optional(),
    traffic_exclusions: z.array(z.enum(["security_events"])).optional(),
    tunnel_id: z.array(z.string()).optional(),
    tunnel_name: z.array(z.string()).optional(),
    type: z.array(z.string()).optional(),
    where: z.array(z.string()).optional(),
    zones: z.array(z.string()).optional(),
  }).optional(),
  mechanisms: z.object({
    email: z.array(z.object({
      id: z.string().optional(),
    })).optional(),
    pagerduty: z.array(z.object({
      id: z.string().max(32).optional(),
    })).optional(),
    webhooks: z.array(z.object({
      id: z.string().max(32).optional(),
    })).optional(),
  }).optional(),
  name: z.string().optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Policies. Registered at `@swamp/cloudflare/alerting/policies`. */
export const model = {
  type: "@swamp/cloudflare/alerting/policies",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.05.29.1",
      description: "Added: apiToken, apiKey, email",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.26.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
      description: "Policies resource state",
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
      description: "Create a Policies",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["alert_type", "enabled", "mechanisms", "name"].filter((
          k,
        ) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
        const body: Record<string, unknown> = {};
        if (g.alert_interval !== undefined) {
          body.alert_interval = g.alert_interval;
        }
        if (g.alert_type !== undefined) body.alert_type = g.alert_type;
        if (g.description !== undefined) body.description = g.description;
        if (g.enabled !== undefined) body.enabled = g.enabled;
        if (g.filters !== undefined) body.filters = g.filters;
        if (g.mechanisms !== undefined) body.mechanisms = g.mechanisms;
        if (g.name !== undefined) body.name = g.name;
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
      description: "Get a Policies",
      arguments: z.object({
        id: z.string().describe("The ID of the Policies"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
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
        "Look up an existing Policies by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
        const filters: [string, string][] = [];
        if (g.alert_interval !== undefined) {
          filters.push(["alert_interval", String(g.alert_interval)]);
        }
        if (g.alert_type !== undefined) {
          filters.push(["alert_type", String(g.alert_type)]);
        }
        if (g.description !== undefined) {
          filters.push(["description", String(g.description)]);
        }
        if (g.enabled !== undefined) {
          filters.push(["enabled", String(g.enabled)]);
        }
        if (g.name !== undefined) filters.push(["name", String(g.name)]);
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
          throw new Error(`No policies found matching filters: ${filterDesc}`);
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
      description:
        "Import an existing Policies by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Policies to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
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
    update: {
      description: "Update Policies attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Policies by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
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
        const body: Record<string, unknown> = {};
        if (g.alert_interval !== undefined) {
          body.alert_interval = g.alert_interval;
        }
        if (g.alert_type !== undefined) body.alert_type = g.alert_type;
        if (g.description !== undefined) body.description = g.description;
        if (g.enabled !== undefined) body.enabled = g.enabled;
        if (g.filters !== undefined) body.filters = g.filters;
        if (g.mechanisms !== undefined) body.mechanisms = g.mechanisms;
        if (g.name !== undefined) body.name = g.name;
        const unset = [
          "alert_interval",
          "alert_type",
          "description",
          "enabled",
          "filters",
          "mechanisms",
          "name",
        ].filter((k) => body[k] === undefined);
        if (unset.length > 0) {
          const live = await read(endpoint, existing.id, {
            apiToken: g.apiToken,
            apiKey: g.apiKey,
            email: g.email,
          });
          for (const k of unset) {
            if (live[k] !== undefined && live[k] !== null) body[k] = live[k];
          }
        }
        const missingForUpdate = ["alert_type", "enabled", "mechanisms", "name"]
          .filter((k) => body[k] === undefined);
        if (missingForUpdate.length > 0) {
          throw new Error(
            "update requires global arguments: " + missingForUpdate.join(", "),
          );
        }
        const result = await update(endpoint, existing.id, body, "PUT", {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the Policies",
      arguments: z.object({
        id: z.string().describe("The ID of the Policies"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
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
      description: "Sync Policies state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Policies by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/alerting/v3/policies";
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
