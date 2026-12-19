// Copyright (c) HashiCorp, Inc.
// SPDX-License-Identifier: MPL-2.0
import { enumDesc, fileDesc, messageDesc, serviceDesc } from "@bufbuild/protobuf/codegenv2";
import { file_google_protobuf_timestamp } from "@bufbuild/protobuf/wkt";
/**
 * Describes the file tfplugin6/tfplugin6.7.proto.
 */
export const file_tfplugin6_tfplugin6_7 = /*@__PURE__*/ fileDesc("Cht0ZnBsdWdpbjYvdGZwbHVnaW42LjcucHJvdG8SCXRmcGx1Z2luNiItCgxEeW5hbWljVmFsdWUSDwoHbXNncGFjaxgBIAEoDBIMCgRqc29uGAIgASgMIr0BCgpEaWFnbm9zdGljEjAKCHNldmVyaXR5GAEgASgOMh4udGZwbHVnaW42LkRpYWdub3N0aWMuU2V2ZXJpdHkSDwoHc3VtbWFyeRgCIAEoCRIOCgZkZXRhaWwYAyABKAkSKwoJYXR0cmlidXRlGAQgASgLMhgudGZwbHVnaW42LkF0dHJpYnV0ZVBhdGgiLwoIU2V2ZXJpdHkSCwoHSU5WQUxJRBAAEgkKBUVSUk9SEAESCwoHV0FSTklORxACIlMKDUZ1bmN0aW9uRXJyb3ISDAoEdGV4dBgBIAEoCRIeChFmdW5jdGlvbl9hcmd1bWVudBgCIAEoA0gAiAEBQhQKEl9mdW5jdGlvbl9hcmd1bWVudCKkAQoNQXR0cmlidXRlUGF0aBIsCgVzdGVwcxgBIAMoCzIdLnRmcGx1Z2luNi5BdHRyaWJ1dGVQYXRoLlN0ZXAaZQoEU3RlcBIYCg5hdHRyaWJ1dGVfbmFtZRgBIAEoCUgAEhwKEmVsZW1lbnRfa2V5X3N0cmluZxgCIAEoCUgAEhkKD2VsZW1lbnRfa2V5X2ludBgDIAEoA0gAQgoKCHNlbGVjdG9yIjQKDFN0b3BQcm92aWRlchoJCgdSZXF1ZXN0GhkKCFJlc3BvbnNlEg0KBUVycm9yGAEgASgJInsKCFJhd1N0YXRlEgwKBGpzb24YASABKAwSMQoHZmxhdG1hcBgCIAMoCzIgLnRmcGx1Z2luNi5SYXdTdGF0ZS5GbGF0bWFwRW50cnkaLgoMRmxhdG1hcEVudHJ5EgsKA2tleRgBIAEoCRINCgV2YWx1ZRgCIAEoCToCOAEi+AcKBlNjaGVtYRIPCgd2ZXJzaW9uGAEgASgDEiYKBWJsb2NrGAIgASgLMhcudGZwbHVnaW42LlNjaGVtYS5CbG9jaxrXAQoFQmxvY2sSDwoHdmVyc2lvbhgBIAEoAxIvCgphdHRyaWJ1dGVzGAIgAygLMhsudGZwbHVnaW42LlNjaGVtYS5BdHRyaWJ1dGUSMgoLYmxvY2tfdHlwZXMYAyADKAsyHS50ZnBsdWdpbjYuU2NoZW1hLk5lc3RlZEJsb2NrEhMKC2Rlc2NyaXB0aW9uGAQgASgJEi8KEGRlc2NyaXB0aW9uX2tpbmQYBSABKA4yFS50ZnBsdWdpbjYuU3RyaW5nS2luZBISCgpkZXByZWNhdGVkGAYgASgIGvkBCglBdHRyaWJ1dGUSDAoEbmFtZRgBIAEoCRIMCgR0eXBlGAIgASgMEi0KC25lc3RlZF90eXBlGAogASgLMhgudGZwbHVnaW42LlNjaGVtYS5PYmplY3QSEwoLZGVzY3JpcHRpb24YAyABKAkSEAoIcmVxdWlyZWQYBCABKAgSEAoIb3B0aW9uYWwYBSABKAgSEAoIY29tcHV0ZWQYBiABKAgSEQoJc2Vuc2l0aXZlGAcgASgIEi8KEGRlc2NyaXB0aW9uX2tpbmQYCCABKA4yFS50ZnBsdWdpbjYuU3RyaW5nS2luZBISCgpkZXByZWNhdGVkGAkgASgIGvkBCgtOZXN0ZWRCbG9jaxIRCgl0eXBlX25hbWUYASABKAkSJgoFYmxvY2sYAiABKAsyFy50ZnBsdWdpbjYuU2NoZW1hLkJsb2NrEjoKB25lc3RpbmcYAyABKA4yKS50ZnBsdWdpbjYuU2NoZW1hLk5lc3RlZEJsb2NrLk5lc3RpbmdNb2RlEhEKCW1pbl9pdGVtcxgEIAEoAxIRCgltYXhfaXRlbXMYBSABKAMiTQoLTmVzdGluZ01vZGUSCwoHSU5WQUxJRBAAEgoKBlNJTkdMRRABEggKBExJU1QQAhIHCgNTRVQQAxIHCgNNQVAQBBIJCgVHUk9VUBAFGuIBCgZPYmplY3QSLwoKYXR0cmlidXRlcxgBIAMoCzIbLnRmcGx1Z2luNi5TY2hlbWEuQXR0cmlidXRlEjUKB25lc3RpbmcYAyABKA4yJC50ZnBsdWdpbjYuU2NoZW1hLk9iamVjdC5OZXN0aW5nTW9kZRIVCgltaW5faXRlbXMYBCABKANCAhgBEhUKCW1heF9pdGVtcxgFIAEoA0ICGAEiQgoLTmVzdGluZ01vZGUSCwoHSU5WQUxJRBAAEgoKBlNJTkdMRRABEggKBExJU1QQAhIHCgNTRVQQAxIHCgNNQVAQBCLYAwoIRnVuY3Rpb24SMQoKcGFyYW1ldGVycxgBIAMoCzIdLnRmcGx1Z2luNi5GdW5jdGlvbi5QYXJhbWV0ZXISOQoSdmFyaWFkaWNfcGFyYW1ldGVyGAIgASgLMh0udGZwbHVnaW42LkZ1bmN0aW9uLlBhcmFtZXRlchIqCgZyZXR1cm4YAyABKAsyGi50ZnBsdWdpbjYuRnVuY3Rpb24uUmV0dXJuEg8KB3N1bW1hcnkYBCABKAkSEwoLZGVzY3JpcHRpb24YBSABKAkSLwoQZGVzY3JpcHRpb25fa2luZBgGIAEoDjIVLnRmcGx1Z2luNi5TdHJpbmdLaW5kEhsKE2RlcHJlY2F0aW9uX21lc3NhZ2UYByABKAkapQEKCVBhcmFtZXRlchIMCgRuYW1lGAEgASgJEgwKBHR5cGUYAiABKAwSGAoQYWxsb3dfbnVsbF92YWx1ZRgDIAEoCBIcChRhbGxvd191bmtub3duX3ZhbHVlcxgEIAEoCBITCgtkZXNjcmlwdGlvbhgFIAEoCRIvChBkZXNjcmlwdGlvbl9raW5kGAYgASgOMhUudGZwbHVnaW42LlN0cmluZ0tpbmQaFgoGUmV0dXJuEgwKBHR5cGUYASABKAwibQoSU2VydmVyQ2FwYWJpbGl0aWVzEhQKDHBsYW5fZGVzdHJveRgBIAEoCBIkChxnZXRfcHJvdmlkZXJfc2NoZW1hX29wdGlvbmFsGAIgASgIEhsKE21vdmVfcmVzb3VyY2Vfc3RhdGUYAyABKAgiLgoSQ2xpZW50Q2FwYWJpbGl0aWVzEhgKEGRlZmVycmFsX2FsbG93ZWQYASABKAgimgEKCERlZmVycmVkEioKBnJlYXNvbhgBIAEoDjIaLnRmcGx1Z2luNi5EZWZlcnJlZC5SZWFzb24iYgoGUmVhc29uEgsKB1VOS05PV04QABIbChdSRVNPVVJDRV9DT05GSUdfVU5LTk9XThABEhsKF1BST1ZJREVSX0NPTkZJR19VTktOT1dOEAISEQoNQUJTRU5UX1BSRVJFURADIqcECgtHZXRNZXRhZGF0YRoJCgdSZXF1ZXN0GvICCghSZXNwb25zZRI6ChNzZXJ2ZXJfY2FwYWJpbGl0aWVzGAEgASgLMh0udGZwbHVnaW42LlNlcnZlckNhcGFiaWxpdGllcxIqCgtkaWFnbm9zdGljcxgCIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljEj8KDGRhdGFfc291cmNlcxgDIAMoCzIpLnRmcGx1Z2luNi5HZXRNZXRhZGF0YS5EYXRhU291cmNlTWV0YWRhdGESOgoJcmVzb3VyY2VzGAQgAygLMicudGZwbHVnaW42LkdldE1ldGFkYXRhLlJlc291cmNlTWV0YWRhdGESOgoJZnVuY3Rpb25zGAUgAygLMicudGZwbHVnaW42LkdldE1ldGFkYXRhLkZ1bmN0aW9uTWV0YWRhdGESRQoTZXBoZW1lcmFsX3Jlc291cmNlcxgGIAMoCzIoLnRmcGx1Z2luNi5HZXRNZXRhZGF0YS5FcGhlbWVyYWxNZXRhZGF0YRomChFFcGhlbWVyYWxNZXRhZGF0YRIRCgl0eXBlX25hbWUYASABKAkaIAoQRnVuY3Rpb25NZXRhZGF0YRIMCgRuYW1lGAEgASgJGicKEkRhdGFTb3VyY2VNZXRhZGF0YRIRCgl0eXBlX25hbWUYASABKAkaJQoQUmVzb3VyY2VNZXRhZGF0YRIRCgl0eXBlX25hbWUYASABKAki+AYKEUdldFByb3ZpZGVyU2NoZW1hGgkKB1JlcXVlc3Qa1wYKCFJlc3BvbnNlEiMKCHByb3ZpZGVyGAEgASgLMhEudGZwbHVnaW42LlNjaGVtYRJUChByZXNvdXJjZV9zY2hlbWFzGAIgAygLMjoudGZwbHVnaW42LkdldFByb3ZpZGVyU2NoZW1hLlJlc3BvbnNlLlJlc291cmNlU2NoZW1hc0VudHJ5ElkKE2RhdGFfc291cmNlX3NjaGVtYXMYAyADKAsyPC50ZnBsdWdpbjYuR2V0UHJvdmlkZXJTY2hlbWEuUmVzcG9uc2UuRGF0YVNvdXJjZVNjaGVtYXNFbnRyeRJHCglmdW5jdGlvbnMYByADKAsyNC50ZnBsdWdpbjYuR2V0UHJvdmlkZXJTY2hlbWEuUmVzcG9uc2UuRnVuY3Rpb25zRW50cnkSZwoaZXBoZW1lcmFsX3Jlc291cmNlX3NjaGVtYXMYCCADKAsyQy50ZnBsdWdpbjYuR2V0UHJvdmlkZXJTY2hlbWEuUmVzcG9uc2UuRXBoZW1lcmFsUmVzb3VyY2VTY2hlbWFzRW50cnkSKgoLZGlhZ25vc3RpY3MYBCADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYxIoCg1wcm92aWRlcl9tZXRhGAUgASgLMhEudGZwbHVnaW42LlNjaGVtYRI6ChNzZXJ2ZXJfY2FwYWJpbGl0aWVzGAYgASgLMh0udGZwbHVnaW42LlNlcnZlckNhcGFiaWxpdGllcxpJChRSZXNvdXJjZVNjaGVtYXNFbnRyeRILCgNrZXkYASABKAkSIAoFdmFsdWUYAiABKAsyES50ZnBsdWdpbjYuU2NoZW1hOgI4ARpLChZEYXRhU291cmNlU2NoZW1hc0VudHJ5EgsKA2tleRgBIAEoCRIgCgV2YWx1ZRgCIAEoCzIRLnRmcGx1Z2luNi5TY2hlbWE6AjgBGkUKDkZ1bmN0aW9uc0VudHJ5EgsKA2tleRgBIAEoCRIiCgV2YWx1ZRgCIAEoCzITLnRmcGx1Z2luNi5GdW5jdGlvbjoCOAEaUgodRXBoZW1lcmFsUmVzb3VyY2VTY2hlbWFzRW50cnkSCwoDa2V5GAEgASgJEiAKBXZhbHVlGAIgASgLMhEudGZwbHVnaW42LlNjaGVtYToCOAEihAEKFlZhbGlkYXRlUHJvdmlkZXJDb25maWcaMgoHUmVxdWVzdBInCgZjb25maWcYASABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlGjYKCFJlc3BvbnNlEioKC2RpYWdub3N0aWNzGAIgAygLMhUudGZwbHVnaW42LkRpYWdub3N0aWMi1gEKFFVwZ3JhZGVSZXNvdXJjZVN0YXRlGlUKB1JlcXVlc3QSEQoJdHlwZV9uYW1lGAEgASgJEg8KB3ZlcnNpb24YAiABKAMSJgoJcmF3X3N0YXRlGAMgASgLMhMudGZwbHVnaW42LlJhd1N0YXRlGmcKCFJlc3BvbnNlEi8KDnVwZ3JhZGVkX3N0YXRlGAEgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRIqCgtkaWFnbm9zdGljcxgCIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljIpcBChZWYWxpZGF0ZVJlc291cmNlQ29uZmlnGkUKB1JlcXVlc3QSEQoJdHlwZV9uYW1lGAEgASgJEicKBmNvbmZpZxgCIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUaNgoIUmVzcG9uc2USKgoLZGlhZ25vc3RpY3MYASADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYyKbAQoaVmFsaWRhdGVEYXRhUmVzb3VyY2VDb25maWcaRQoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSJwoGY29uZmlnGAIgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRo2CghSZXNwb25zZRIqCgtkaWFnbm9zdGljcxgBIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljIqABCh9WYWxpZGF0ZUVwaGVtZXJhbFJlc291cmNlQ29uZmlnGkUKB1JlcXVlc3QSEQoJdHlwZV9uYW1lGAEgASgJEicKBmNvbmZpZxgCIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUaNgoIUmVzcG9uc2USKgoLZGlhZ25vc3RpY3MYASADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYyLXAQoRQ29uZmlndXJlUHJvdmlkZXIaiQEKB1JlcXVlc3QSGQoRdGVycmFmb3JtX3ZlcnNpb24YASABKAkSJwoGY29uZmlnGAIgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRI6ChNjbGllbnRfY2FwYWJpbGl0aWVzGAMgASgLMh0udGZwbHVnaW42LkNsaWVudENhcGFiaWxpdGllcxo2CghSZXNwb25zZRIqCgtkaWFnbm9zdGljcxgBIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljIvcCCgxSZWFkUmVzb3VyY2UayQEKB1JlcXVlc3QSEQoJdHlwZV9uYW1lGAEgASgJEi4KDWN1cnJlbnRfc3RhdGUYAiABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEg8KB3ByaXZhdGUYAyABKAwSLgoNcHJvdmlkZXJfbWV0YRgEIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSOgoTY2xpZW50X2NhcGFiaWxpdGllcxgFIAEoCzIdLnRmcGx1Z2luNi5DbGllbnRDYXBhYmlsaXRpZXMamgEKCFJlc3BvbnNlEioKCW5ld19zdGF0ZRgBIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSKgoLZGlhZ25vc3RpY3MYAiADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYxIPCgdwcml2YXRlGAMgASgMEiUKCGRlZmVycmVkGAQgASgLMhMudGZwbHVnaW42LkRlZmVycmVkIrsEChJQbGFuUmVzb3VyY2VDaGFuZ2UaqwIKB1JlcXVlc3QSEQoJdHlwZV9uYW1lGAEgASgJEiwKC3ByaW9yX3N0YXRlGAIgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRIzChJwcm9wb3NlZF9uZXdfc3RhdGUYAyABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEicKBmNvbmZpZxgEIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSFQoNcHJpb3JfcHJpdmF0ZRgFIAEoDBIuCg1wcm92aWRlcl9tZXRhGAYgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRI6ChNjbGllbnRfY2FwYWJpbGl0aWVzGAcgASgLMh0udGZwbHVnaW42LkNsaWVudENhcGFiaWxpdGllcxr2AQoIUmVzcG9uc2USLgoNcGxhbm5lZF9zdGF0ZRgBIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSMgoQcmVxdWlyZXNfcmVwbGFjZRgCIAMoCzIYLnRmcGx1Z2luNi5BdHRyaWJ1dGVQYXRoEhcKD3BsYW5uZWRfcHJpdmF0ZRgDIAEoDBIqCgtkaWFnbm9zdGljcxgEIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljEhoKEmxlZ2FjeV90eXBlX3N5c3RlbRgFIAEoCBIlCghkZWZlcnJlZBgGIAEoCzITLnRmcGx1Z2luNi5EZWZlcnJlZCKWAwoTQXBwbHlSZXNvdXJjZUNoYW5nZRrsAQoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSLAoLcHJpb3Jfc3RhdGUYAiABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEi4KDXBsYW5uZWRfc3RhdGUYAyABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEicKBmNvbmZpZxgEIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSFwoPcGxhbm5lZF9wcml2YXRlGAUgASgMEi4KDXByb3ZpZGVyX21ldGEYBiABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlGo8BCghSZXNwb25zZRIqCgluZXdfc3RhdGUYASABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEg8KB3ByaXZhdGUYAiABKAwSKgoLZGlhZ25vc3RpY3MYAyADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYxIaChJsZWdhY3lfdHlwZV9zeXN0ZW0YBCABKAgiiAMKE0ltcG9ydFJlc291cmNlU3RhdGUaZAoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSCgoCaWQYAiABKAkSOgoTY2xpZW50X2NhcGFiaWxpdGllcxgDIAEoCzIdLnRmcGx1Z2luNi5DbGllbnRDYXBhYmlsaXRpZXMaXgoQSW1wb3J0ZWRSZXNvdXJjZRIRCgl0eXBlX25hbWUYASABKAkSJgoFc3RhdGUYAiABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEg8KB3ByaXZhdGUYAyABKAwaqgEKCFJlc3BvbnNlEksKEmltcG9ydGVkX3Jlc291cmNlcxgBIAMoCzIvLnRmcGx1Z2luNi5JbXBvcnRSZXNvdXJjZVN0YXRlLkltcG9ydGVkUmVzb3VyY2USKgoLZGlhZ25vc3RpY3MYAiADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYxIlCghkZWZlcnJlZBgDIAEoCzITLnRmcGx1Z2luNi5EZWZlcnJlZCLVAgoRTW92ZVJlc291cmNlU3RhdGUawAEKB1JlcXVlc3QSHwoXc291cmNlX3Byb3ZpZGVyX2FkZHJlc3MYASABKAkSGAoQc291cmNlX3R5cGVfbmFtZRgCIAEoCRIdChVzb3VyY2Vfc2NoZW1hX3ZlcnNpb24YAyABKAMSKQoMc291cmNlX3N0YXRlGAQgASgLMhMudGZwbHVnaW42LlJhd1N0YXRlEhgKEHRhcmdldF90eXBlX25hbWUYBSABKAkSFgoOc291cmNlX3ByaXZhdGUYBiABKAwafQoIUmVzcG9uc2USLQoMdGFyZ2V0X3N0YXRlGAEgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRIqCgtkaWFnbm9zdGljcxgCIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljEhYKDnRhcmdldF9wcml2YXRlGAMgASgMIswCCg5SZWFkRGF0YVNvdXJjZRqxAQoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSJwoGY29uZmlnGAIgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRIuCg1wcm92aWRlcl9tZXRhGAMgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRI6ChNjbGllbnRfY2FwYWJpbGl0aWVzGAQgASgLMh0udGZwbHVnaW42LkNsaWVudENhcGFiaWxpdGllcxqFAQoIUmVzcG9uc2USJgoFc3RhdGUYASABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEioKC2RpYWdub3N0aWNzGAIgAygLMhUudGZwbHVnaW42LkRpYWdub3N0aWMSJQoIZGVmZXJyZWQYAyABKAsyEy50ZnBsdWdpbjYuRGVmZXJyZWQihgMKFU9wZW5FcGhlbWVyYWxSZXNvdXJjZRqBAQoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSJwoGY29uZmlnGAIgASgLMhcudGZwbHVnaW42LkR5bmFtaWNWYWx1ZRI6ChNjbGllbnRfY2FwYWJpbGl0aWVzGAMgASgLMh0udGZwbHVnaW42LkNsaWVudENhcGFiaWxpdGllcxroAQoIUmVzcG9uc2USKgoLZGlhZ25vc3RpY3MYASADKAsyFS50ZnBsdWdpbjYuRGlhZ25vc3RpYxIxCghyZW5ld19hdBgCIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXBIAIgBARInCgZyZXN1bHQYAyABKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlEhQKB3ByaXZhdGUYBCABKAxIAYgBARIlCghkZWZlcnJlZBgFIAEoCzITLnRmcGx1Z2luNi5EZWZlcnJlZEILCglfcmVuZXdfYXRCCgoIX3ByaXZhdGUi8wEKFlJlbmV3RXBoZW1lcmFsUmVzb3VyY2UaPgoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSFAoHcHJpdmF0ZRgCIAEoDEgAiAEBQgoKCF9wcml2YXRlGpgBCghSZXNwb25zZRIqCgtkaWFnbm9zdGljcxgBIAMoCzIVLnRmcGx1Z2luNi5EaWFnbm9zdGljEjEKCHJlbmV3X2F0GAIgASgLMhouZ29vZ2xlLnByb3RvYnVmLlRpbWVzdGFtcEgAiAEBEhQKB3ByaXZhdGUYAyABKAxIAYgBAUILCglfcmVuZXdfYXRCCgoIX3ByaXZhdGUikAEKFkNsb3NlRXBoZW1lcmFsUmVzb3VyY2UaPgoHUmVxdWVzdBIRCgl0eXBlX25hbWUYASABKAkSFAoHcHJpdmF0ZRgCIAEoDEgAiAEBQgoKCF9wcml2YXRlGjYKCFJlc3BvbnNlEioKC2RpYWdub3N0aWNzGAEgAygLMhUudGZwbHVnaW42LkRpYWdub3N0aWMi3QEKDEdldEZ1bmN0aW9ucxoJCgdSZXF1ZXN0GsEBCghSZXNwb25zZRJCCglmdW5jdGlvbnMYASADKAsyLy50ZnBsdWdpbjYuR2V0RnVuY3Rpb25zLlJlc3BvbnNlLkZ1bmN0aW9uc0VudHJ5EioKC2RpYWdub3N0aWNzGAIgAygLMhUudGZwbHVnaW42LkRpYWdub3N0aWMaRQoORnVuY3Rpb25zRW50cnkSCwoDa2V5GAEgASgJEiIKBXZhbHVlGAIgASgLMhMudGZwbHVnaW42LkZ1bmN0aW9uOgI4ASKxAQoMQ2FsbEZ1bmN0aW9uGkMKB1JlcXVlc3QSDAoEbmFtZRgBIAEoCRIqCglhcmd1bWVudHMYAiADKAsyFy50ZnBsdWdpbjYuRHluYW1pY1ZhbHVlGlwKCFJlc3BvbnNlEicKBnJlc3VsdBgBIAEoCzIXLnRmcGx1Z2luNi5EeW5hbWljVmFsdWUSJwoFZXJyb3IYAiABKAsyGC50ZnBsdWdpbjYuRnVuY3Rpb25FcnJvciolCgpTdHJpbmdLaW5kEgkKBVBMQUlOEAASDAoITUFSS0RPV04QATKBEAoIUHJvdmlkZXISTgoLR2V0TWV0YWRhdGESHi50ZnBsdWdpbjYuR2V0TWV0YWRhdGEuUmVxdWVzdBofLnRmcGx1Z2luNi5HZXRNZXRhZGF0YS5SZXNwb25zZRJgChFHZXRQcm92aWRlclNjaGVtYRIkLnRmcGx1Z2luNi5HZXRQcm92aWRlclNjaGVtYS5SZXF1ZXN0GiUudGZwbHVnaW42LkdldFByb3ZpZGVyU2NoZW1hLlJlc3BvbnNlEm8KFlZhbGlkYXRlUHJvdmlkZXJDb25maWcSKS50ZnBsdWdpbjYuVmFsaWRhdGVQcm92aWRlckNvbmZpZy5SZXF1ZXN0GioudGZwbHVnaW42LlZhbGlkYXRlUHJvdmlkZXJDb25maWcuUmVzcG9uc2USbwoWVmFsaWRhdGVSZXNvdXJjZUNvbmZpZxIpLnRmcGx1Z2luNi5WYWxpZGF0ZVJlc291cmNlQ29uZmlnLlJlcXVlc3QaKi50ZnBsdWdpbjYuVmFsaWRhdGVSZXNvdXJjZUNvbmZpZy5SZXNwb25zZRJ7ChpWYWxpZGF0ZURhdGFSZXNvdXJjZUNvbmZpZxItLnRmcGx1Z2luNi5WYWxpZGF0ZURhdGFSZXNvdXJjZUNvbmZpZy5SZXF1ZXN0Gi4udGZwbHVnaW42LlZhbGlkYXRlRGF0YVJlc291cmNlQ29uZmlnLlJlc3BvbnNlEmkKFFVwZ3JhZGVSZXNvdXJjZVN0YXRlEicudGZwbHVnaW42LlVwZ3JhZGVSZXNvdXJjZVN0YXRlLlJlcXVlc3QaKC50ZnBsdWdpbjYuVXBncmFkZVJlc291cmNlU3RhdGUuUmVzcG9uc2USYAoRQ29uZmlndXJlUHJvdmlkZXISJC50ZnBsdWdpbjYuQ29uZmlndXJlUHJvdmlkZXIuUmVxdWVzdBolLnRmcGx1Z2luNi5Db25maWd1cmVQcm92aWRlci5SZXNwb25zZRJRCgxSZWFkUmVzb3VyY2USHy50ZnBsdWdpbjYuUmVhZFJlc291cmNlLlJlcXVlc3QaIC50ZnBsdWdpbjYuUmVhZFJlc291cmNlLlJlc3BvbnNlEmMKElBsYW5SZXNvdXJjZUNoYW5nZRIlLnRmcGx1Z2luNi5QbGFuUmVzb3VyY2VDaGFuZ2UuUmVxdWVzdBomLnRmcGx1Z2luNi5QbGFuUmVzb3VyY2VDaGFuZ2UuUmVzcG9uc2USZgoTQXBwbHlSZXNvdXJjZUNoYW5nZRImLnRmcGx1Z2luNi5BcHBseVJlc291cmNlQ2hhbmdlLlJlcXVlc3QaJy50ZnBsdWdpbjYuQXBwbHlSZXNvdXJjZUNoYW5nZS5SZXNwb25zZRJmChNJbXBvcnRSZXNvdXJjZVN0YXRlEiYudGZwbHVnaW42LkltcG9ydFJlc291cmNlU3RhdGUuUmVxdWVzdBonLnRmcGx1Z2luNi5JbXBvcnRSZXNvdXJjZVN0YXRlLlJlc3BvbnNlEmAKEU1vdmVSZXNvdXJjZVN0YXRlEiQudGZwbHVnaW42Lk1vdmVSZXNvdXJjZVN0YXRlLlJlcXVlc3QaJS50ZnBsdWdpbjYuTW92ZVJlc291cmNlU3RhdGUuUmVzcG9uc2USVwoOUmVhZERhdGFTb3VyY2USIS50ZnBsdWdpbjYuUmVhZERhdGFTb3VyY2UuUmVxdWVzdBoiLnRmcGx1Z2luNi5SZWFkRGF0YVNvdXJjZS5SZXNwb25zZRKKAQofVmFsaWRhdGVFcGhlbWVyYWxSZXNvdXJjZUNvbmZpZxIyLnRmcGx1Z2luNi5WYWxpZGF0ZUVwaGVtZXJhbFJlc291cmNlQ29uZmlnLlJlcXVlc3QaMy50ZnBsdWdpbjYuVmFsaWRhdGVFcGhlbWVyYWxSZXNvdXJjZUNvbmZpZy5SZXNwb25zZRJsChVPcGVuRXBoZW1lcmFsUmVzb3VyY2USKC50ZnBsdWdpbjYuT3BlbkVwaGVtZXJhbFJlc291cmNlLlJlcXVlc3QaKS50ZnBsdWdpbjYuT3BlbkVwaGVtZXJhbFJlc291cmNlLlJlc3BvbnNlEm8KFlJlbmV3RXBoZW1lcmFsUmVzb3VyY2USKS50ZnBsdWdpbjYuUmVuZXdFcGhlbWVyYWxSZXNvdXJjZS5SZXF1ZXN0GioudGZwbHVnaW42LlJlbmV3RXBoZW1lcmFsUmVzb3VyY2UuUmVzcG9uc2USbwoWQ2xvc2VFcGhlbWVyYWxSZXNvdXJjZRIpLnRmcGx1Z2luNi5DbG9zZUVwaGVtZXJhbFJlc291cmNlLlJlcXVlc3QaKi50ZnBsdWdpbjYuQ2xvc2VFcGhlbWVyYWxSZXNvdXJjZS5SZXNwb25zZRJRCgxHZXRGdW5jdGlvbnMSHy50ZnBsdWdpbjYuR2V0RnVuY3Rpb25zLlJlcXVlc3QaIC50ZnBsdWdpbjYuR2V0RnVuY3Rpb25zLlJlc3BvbnNlElEKDENhbGxGdW5jdGlvbhIfLnRmcGx1Z2luNi5DYWxsRnVuY3Rpb24uUmVxdWVzdBogLnRmcGx1Z2luNi5DYWxsRnVuY3Rpb24uUmVzcG9uc2USUQoMU3RvcFByb3ZpZGVyEh8udGZwbHVnaW42LlN0b3BQcm92aWRlci5SZXF1ZXN0GiAudGZwbHVnaW42LlN0b3BQcm92aWRlci5SZXNwb25zZUIzWjFnaXRodWIuY29tL2hhc2hpY29ycC90ZXJyYWZvcm0vaW50ZXJuYWwvdGZwbHVnaW42YgZwcm90bzM", [file_google_protobuf_timestamp]);
/**
 * Describes the message tfplugin6.DynamicValue.
 * Use `create(DynamicValueSchema)` to create a new message.
 */
export const DynamicValueSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 0);
/**
 * Describes the message tfplugin6.Diagnostic.
 * Use `create(DiagnosticSchema)` to create a new message.
 */
export const DiagnosticSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 1);
/**
 * @generated from enum tfplugin6.Diagnostic.Severity
 */
export var Diagnostic_Severity;
(function (Diagnostic_Severity) {
    /**
     * @generated from enum value: INVALID = 0;
     */
    Diagnostic_Severity[Diagnostic_Severity["INVALID"] = 0] = "INVALID";
    /**
     * @generated from enum value: ERROR = 1;
     */
    Diagnostic_Severity[Diagnostic_Severity["ERROR"] = 1] = "ERROR";
    /**
     * @generated from enum value: WARNING = 2;
     */
    Diagnostic_Severity[Diagnostic_Severity["WARNING"] = 2] = "WARNING";
})(Diagnostic_Severity || (Diagnostic_Severity = {}));
/**
 * Describes the enum tfplugin6.Diagnostic.Severity.
 */
export const Diagnostic_SeveritySchema = /*@__PURE__*/ enumDesc(file_tfplugin6_tfplugin6_7, 1, 0);
/**
 * Describes the message tfplugin6.FunctionError.
 * Use `create(FunctionErrorSchema)` to create a new message.
 */
export const FunctionErrorSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 2);
/**
 * Describes the message tfplugin6.AttributePath.
 * Use `create(AttributePathSchema)` to create a new message.
 */
export const AttributePathSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 3);
/**
 * Describes the message tfplugin6.AttributePath.Step.
 * Use `create(AttributePath_StepSchema)` to create a new message.
 */
export const AttributePath_StepSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 3, 0);
/**
 * Describes the message tfplugin6.StopProvider.
 * Use `create(StopProviderSchema)` to create a new message.
 */
export const StopProviderSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 4);
/**
 * Describes the message tfplugin6.StopProvider.Request.
 * Use `create(StopProvider_RequestSchema)` to create a new message.
 */
export const StopProvider_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 4, 0);
/**
 * Describes the message tfplugin6.StopProvider.Response.
 * Use `create(StopProvider_ResponseSchema)` to create a new message.
 */
export const StopProvider_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 4, 1);
/**
 * Describes the message tfplugin6.RawState.
 * Use `create(RawStateSchema)` to create a new message.
 */
export const RawStateSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 5);
/**
 * Describes the message tfplugin6.Schema.
 * Use `create(SchemaSchema)` to create a new message.
 */
export const SchemaSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 6);
/**
 * Describes the message tfplugin6.Schema.Block.
 * Use `create(Schema_BlockSchema)` to create a new message.
 */
export const Schema_BlockSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 6, 0);
/**
 * Describes the message tfplugin6.Schema.Attribute.
 * Use `create(Schema_AttributeSchema)` to create a new message.
 */
export const Schema_AttributeSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 6, 1);
/**
 * Describes the message tfplugin6.Schema.NestedBlock.
 * Use `create(Schema_NestedBlockSchema)` to create a new message.
 */
export const Schema_NestedBlockSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 6, 2);
/**
 * @generated from enum tfplugin6.Schema.NestedBlock.NestingMode
 */
export var Schema_NestedBlock_NestingMode;
(function (Schema_NestedBlock_NestingMode) {
    /**
     * @generated from enum value: INVALID = 0;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["INVALID"] = 0] = "INVALID";
    /**
     * @generated from enum value: SINGLE = 1;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["SINGLE"] = 1] = "SINGLE";
    /**
     * @generated from enum value: LIST = 2;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["LIST"] = 2] = "LIST";
    /**
     * @generated from enum value: SET = 3;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["SET"] = 3] = "SET";
    /**
     * @generated from enum value: MAP = 4;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["MAP"] = 4] = "MAP";
    /**
     * @generated from enum value: GROUP = 5;
     */
    Schema_NestedBlock_NestingMode[Schema_NestedBlock_NestingMode["GROUP"] = 5] = "GROUP";
})(Schema_NestedBlock_NestingMode || (Schema_NestedBlock_NestingMode = {}));
/**
 * Describes the enum tfplugin6.Schema.NestedBlock.NestingMode.
 */
export const Schema_NestedBlock_NestingModeSchema = /*@__PURE__*/ enumDesc(file_tfplugin6_tfplugin6_7, 6, 2, 0);
/**
 * Describes the message tfplugin6.Schema.Object.
 * Use `create(Schema_ObjectSchema)` to create a new message.
 */
export const Schema_ObjectSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 6, 3);
/**
 * @generated from enum tfplugin6.Schema.Object.NestingMode
 */
export var Schema_Object_NestingMode;
(function (Schema_Object_NestingMode) {
    /**
     * @generated from enum value: INVALID = 0;
     */
    Schema_Object_NestingMode[Schema_Object_NestingMode["INVALID"] = 0] = "INVALID";
    /**
     * @generated from enum value: SINGLE = 1;
     */
    Schema_Object_NestingMode[Schema_Object_NestingMode["SINGLE"] = 1] = "SINGLE";
    /**
     * @generated from enum value: LIST = 2;
     */
    Schema_Object_NestingMode[Schema_Object_NestingMode["LIST"] = 2] = "LIST";
    /**
     * @generated from enum value: SET = 3;
     */
    Schema_Object_NestingMode[Schema_Object_NestingMode["SET"] = 3] = "SET";
    /**
     * @generated from enum value: MAP = 4;
     */
    Schema_Object_NestingMode[Schema_Object_NestingMode["MAP"] = 4] = "MAP";
})(Schema_Object_NestingMode || (Schema_Object_NestingMode = {}));
/**
 * Describes the enum tfplugin6.Schema.Object.NestingMode.
 */
export const Schema_Object_NestingModeSchema = /*@__PURE__*/ enumDesc(file_tfplugin6_tfplugin6_7, 6, 3, 0);
/**
 * Describes the message tfplugin6.Function.
 * Use `create(FunctionSchema)` to create a new message.
 */
export const FunctionSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 7);
/**
 * Describes the message tfplugin6.Function.Parameter.
 * Use `create(Function_ParameterSchema)` to create a new message.
 */
export const Function_ParameterSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 7, 0);
/**
 * Describes the message tfplugin6.Function.Return.
 * Use `create(Function_ReturnSchema)` to create a new message.
 */
export const Function_ReturnSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 7, 1);
/**
 * Describes the message tfplugin6.ServerCapabilities.
 * Use `create(ServerCapabilitiesSchema)` to create a new message.
 */
export const ServerCapabilitiesSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 8);
/**
 * Describes the message tfplugin6.ClientCapabilities.
 * Use `create(ClientCapabilitiesSchema)` to create a new message.
 */
export const ClientCapabilitiesSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 9);
/**
 * Describes the message tfplugin6.Deferred.
 * Use `create(DeferredSchema)` to create a new message.
 */
export const DeferredSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 10);
/**
 * Reason is the reason for deferring the change.
 *
 * @generated from enum tfplugin6.Deferred.Reason
 */
export var Deferred_Reason;
(function (Deferred_Reason) {
    /**
     * UNKNOWN is the default value, and should not be used.
     *
     * @generated from enum value: UNKNOWN = 0;
     */
    Deferred_Reason[Deferred_Reason["UNKNOWN"] = 0] = "UNKNOWN";
    /**
     * RESOURCE_CONFIG_UNKNOWN is used when the config is partially unknown and
     * the real values need to be known before the change can be planned.
     *
     * @generated from enum value: RESOURCE_CONFIG_UNKNOWN = 1;
     */
    Deferred_Reason[Deferred_Reason["RESOURCE_CONFIG_UNKNOWN"] = 1] = "RESOURCE_CONFIG_UNKNOWN";
    /**
     * PROVIDER_CONFIG_UNKNOWN is used when parts of the provider configuration
     * are unknown, e.g. the provider configuration is only known after the
     * apply is done.
     *
     * @generated from enum value: PROVIDER_CONFIG_UNKNOWN = 2;
     */
    Deferred_Reason[Deferred_Reason["PROVIDER_CONFIG_UNKNOWN"] = 2] = "PROVIDER_CONFIG_UNKNOWN";
    /**
     * ABSENT_PREREQ is used when a hard dependency has not been satisfied.
     *
     * @generated from enum value: ABSENT_PREREQ = 3;
     */
    Deferred_Reason[Deferred_Reason["ABSENT_PREREQ"] = 3] = "ABSENT_PREREQ";
})(Deferred_Reason || (Deferred_Reason = {}));
/**
 * Describes the enum tfplugin6.Deferred.Reason.
 */
export const Deferred_ReasonSchema = /*@__PURE__*/ enumDesc(file_tfplugin6_tfplugin6_7, 10, 0);
/**
 * Describes the message tfplugin6.GetMetadata.
 * Use `create(GetMetadataSchema)` to create a new message.
 */
export const GetMetadataSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11);
/**
 * Describes the message tfplugin6.GetMetadata.Request.
 * Use `create(GetMetadata_RequestSchema)` to create a new message.
 */
export const GetMetadata_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 0);
/**
 * Describes the message tfplugin6.GetMetadata.Response.
 * Use `create(GetMetadata_ResponseSchema)` to create a new message.
 */
export const GetMetadata_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 1);
/**
 * Describes the message tfplugin6.GetMetadata.EphemeralMetadata.
 * Use `create(GetMetadata_EphemeralMetadataSchema)` to create a new message.
 */
export const GetMetadata_EphemeralMetadataSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 2);
/**
 * Describes the message tfplugin6.GetMetadata.FunctionMetadata.
 * Use `create(GetMetadata_FunctionMetadataSchema)` to create a new message.
 */
export const GetMetadata_FunctionMetadataSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 3);
/**
 * Describes the message tfplugin6.GetMetadata.DataSourceMetadata.
 * Use `create(GetMetadata_DataSourceMetadataSchema)` to create a new message.
 */
export const GetMetadata_DataSourceMetadataSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 4);
/**
 * Describes the message tfplugin6.GetMetadata.ResourceMetadata.
 * Use `create(GetMetadata_ResourceMetadataSchema)` to create a new message.
 */
export const GetMetadata_ResourceMetadataSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 11, 5);
/**
 * Describes the message tfplugin6.GetProviderSchema.
 * Use `create(GetProviderSchemaSchema)` to create a new message.
 */
export const GetProviderSchemaSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 12);
/**
 * Describes the message tfplugin6.GetProviderSchema.Request.
 * Use `create(GetProviderSchema_RequestSchema)` to create a new message.
 */
export const GetProviderSchema_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 12, 0);
/**
 * Describes the message tfplugin6.GetProviderSchema.Response.
 * Use `create(GetProviderSchema_ResponseSchema)` to create a new message.
 */
export const GetProviderSchema_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 12, 1);
/**
 * Describes the message tfplugin6.ValidateProviderConfig.
 * Use `create(ValidateProviderConfigSchema)` to create a new message.
 */
export const ValidateProviderConfigSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 13);
/**
 * Describes the message tfplugin6.ValidateProviderConfig.Request.
 * Use `create(ValidateProviderConfig_RequestSchema)` to create a new message.
 */
export const ValidateProviderConfig_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 13, 0);
/**
 * Describes the message tfplugin6.ValidateProviderConfig.Response.
 * Use `create(ValidateProviderConfig_ResponseSchema)` to create a new message.
 */
export const ValidateProviderConfig_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 13, 1);
/**
 * Describes the message tfplugin6.UpgradeResourceState.
 * Use `create(UpgradeResourceStateSchema)` to create a new message.
 */
export const UpgradeResourceStateSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 14);
/**
 * Describes the message tfplugin6.UpgradeResourceState.Request.
 * Use `create(UpgradeResourceState_RequestSchema)` to create a new message.
 */
export const UpgradeResourceState_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 14, 0);
/**
 * Describes the message tfplugin6.UpgradeResourceState.Response.
 * Use `create(UpgradeResourceState_ResponseSchema)` to create a new message.
 */
export const UpgradeResourceState_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 14, 1);
/**
 * Describes the message tfplugin6.ValidateResourceConfig.
 * Use `create(ValidateResourceConfigSchema)` to create a new message.
 */
export const ValidateResourceConfigSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 15);
/**
 * Describes the message tfplugin6.ValidateResourceConfig.Request.
 * Use `create(ValidateResourceConfig_RequestSchema)` to create a new message.
 */
export const ValidateResourceConfig_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 15, 0);
/**
 * Describes the message tfplugin6.ValidateResourceConfig.Response.
 * Use `create(ValidateResourceConfig_ResponseSchema)` to create a new message.
 */
export const ValidateResourceConfig_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 15, 1);
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.
 * Use `create(ValidateDataResourceConfigSchema)` to create a new message.
 */
export const ValidateDataResourceConfigSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 16);
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.Request.
 * Use `create(ValidateDataResourceConfig_RequestSchema)` to create a new message.
 */
export const ValidateDataResourceConfig_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 16, 0);
/**
 * Describes the message tfplugin6.ValidateDataResourceConfig.Response.
 * Use `create(ValidateDataResourceConfig_ResponseSchema)` to create a new message.
 */
export const ValidateDataResourceConfig_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 16, 1);
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.
 * Use `create(ValidateEphemeralResourceConfigSchema)` to create a new message.
 */
export const ValidateEphemeralResourceConfigSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 17);
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.Request.
 * Use `create(ValidateEphemeralResourceConfig_RequestSchema)` to create a new message.
 */
export const ValidateEphemeralResourceConfig_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 17, 0);
/**
 * Describes the message tfplugin6.ValidateEphemeralResourceConfig.Response.
 * Use `create(ValidateEphemeralResourceConfig_ResponseSchema)` to create a new message.
 */
export const ValidateEphemeralResourceConfig_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 17, 1);
/**
 * Describes the message tfplugin6.ConfigureProvider.
 * Use `create(ConfigureProviderSchema)` to create a new message.
 */
export const ConfigureProviderSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 18);
/**
 * Describes the message tfplugin6.ConfigureProvider.Request.
 * Use `create(ConfigureProvider_RequestSchema)` to create a new message.
 */
export const ConfigureProvider_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 18, 0);
/**
 * Describes the message tfplugin6.ConfigureProvider.Response.
 * Use `create(ConfigureProvider_ResponseSchema)` to create a new message.
 */
export const ConfigureProvider_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 18, 1);
/**
 * Describes the message tfplugin6.ReadResource.
 * Use `create(ReadResourceSchema)` to create a new message.
 */
export const ReadResourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 19);
/**
 * Describes the message tfplugin6.ReadResource.Request.
 * Use `create(ReadResource_RequestSchema)` to create a new message.
 */
export const ReadResource_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 19, 0);
/**
 * Describes the message tfplugin6.ReadResource.Response.
 * Use `create(ReadResource_ResponseSchema)` to create a new message.
 */
export const ReadResource_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 19, 1);
/**
 * Describes the message tfplugin6.PlanResourceChange.
 * Use `create(PlanResourceChangeSchema)` to create a new message.
 */
export const PlanResourceChangeSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 20);
/**
 * Describes the message tfplugin6.PlanResourceChange.Request.
 * Use `create(PlanResourceChange_RequestSchema)` to create a new message.
 */
export const PlanResourceChange_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 20, 0);
/**
 * Describes the message tfplugin6.PlanResourceChange.Response.
 * Use `create(PlanResourceChange_ResponseSchema)` to create a new message.
 */
export const PlanResourceChange_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 20, 1);
/**
 * Describes the message tfplugin6.ApplyResourceChange.
 * Use `create(ApplyResourceChangeSchema)` to create a new message.
 */
export const ApplyResourceChangeSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 21);
/**
 * Describes the message tfplugin6.ApplyResourceChange.Request.
 * Use `create(ApplyResourceChange_RequestSchema)` to create a new message.
 */
export const ApplyResourceChange_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 21, 0);
/**
 * Describes the message tfplugin6.ApplyResourceChange.Response.
 * Use `create(ApplyResourceChange_ResponseSchema)` to create a new message.
 */
export const ApplyResourceChange_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 21, 1);
/**
 * Describes the message tfplugin6.ImportResourceState.
 * Use `create(ImportResourceStateSchema)` to create a new message.
 */
export const ImportResourceStateSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 22);
/**
 * Describes the message tfplugin6.ImportResourceState.Request.
 * Use `create(ImportResourceState_RequestSchema)` to create a new message.
 */
export const ImportResourceState_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 22, 0);
/**
 * Describes the message tfplugin6.ImportResourceState.ImportedResource.
 * Use `create(ImportResourceState_ImportedResourceSchema)` to create a new message.
 */
export const ImportResourceState_ImportedResourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 22, 1);
/**
 * Describes the message tfplugin6.ImportResourceState.Response.
 * Use `create(ImportResourceState_ResponseSchema)` to create a new message.
 */
export const ImportResourceState_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 22, 2);
/**
 * Describes the message tfplugin6.MoveResourceState.
 * Use `create(MoveResourceStateSchema)` to create a new message.
 */
export const MoveResourceStateSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 23);
/**
 * Describes the message tfplugin6.MoveResourceState.Request.
 * Use `create(MoveResourceState_RequestSchema)` to create a new message.
 */
export const MoveResourceState_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 23, 0);
/**
 * Describes the message tfplugin6.MoveResourceState.Response.
 * Use `create(MoveResourceState_ResponseSchema)` to create a new message.
 */
export const MoveResourceState_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 23, 1);
/**
 * Describes the message tfplugin6.ReadDataSource.
 * Use `create(ReadDataSourceSchema)` to create a new message.
 */
export const ReadDataSourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 24);
/**
 * Describes the message tfplugin6.ReadDataSource.Request.
 * Use `create(ReadDataSource_RequestSchema)` to create a new message.
 */
export const ReadDataSource_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 24, 0);
/**
 * Describes the message tfplugin6.ReadDataSource.Response.
 * Use `create(ReadDataSource_ResponseSchema)` to create a new message.
 */
export const ReadDataSource_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 24, 1);
/**
 * Describes the message tfplugin6.OpenEphemeralResource.
 * Use `create(OpenEphemeralResourceSchema)` to create a new message.
 */
export const OpenEphemeralResourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 25);
/**
 * Describes the message tfplugin6.OpenEphemeralResource.Request.
 * Use `create(OpenEphemeralResource_RequestSchema)` to create a new message.
 */
export const OpenEphemeralResource_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 25, 0);
/**
 * Describes the message tfplugin6.OpenEphemeralResource.Response.
 * Use `create(OpenEphemeralResource_ResponseSchema)` to create a new message.
 */
export const OpenEphemeralResource_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 25, 1);
/**
 * Describes the message tfplugin6.RenewEphemeralResource.
 * Use `create(RenewEphemeralResourceSchema)` to create a new message.
 */
export const RenewEphemeralResourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 26);
/**
 * Describes the message tfplugin6.RenewEphemeralResource.Request.
 * Use `create(RenewEphemeralResource_RequestSchema)` to create a new message.
 */
export const RenewEphemeralResource_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 26, 0);
/**
 * Describes the message tfplugin6.RenewEphemeralResource.Response.
 * Use `create(RenewEphemeralResource_ResponseSchema)` to create a new message.
 */
export const RenewEphemeralResource_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 26, 1);
/**
 * Describes the message tfplugin6.CloseEphemeralResource.
 * Use `create(CloseEphemeralResourceSchema)` to create a new message.
 */
export const CloseEphemeralResourceSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 27);
/**
 * Describes the message tfplugin6.CloseEphemeralResource.Request.
 * Use `create(CloseEphemeralResource_RequestSchema)` to create a new message.
 */
export const CloseEphemeralResource_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 27, 0);
/**
 * Describes the message tfplugin6.CloseEphemeralResource.Response.
 * Use `create(CloseEphemeralResource_ResponseSchema)` to create a new message.
 */
export const CloseEphemeralResource_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 27, 1);
/**
 * Describes the message tfplugin6.GetFunctions.
 * Use `create(GetFunctionsSchema)` to create a new message.
 */
export const GetFunctionsSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 28);
/**
 * Describes the message tfplugin6.GetFunctions.Request.
 * Use `create(GetFunctions_RequestSchema)` to create a new message.
 */
export const GetFunctions_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 28, 0);
/**
 * Describes the message tfplugin6.GetFunctions.Response.
 * Use `create(GetFunctions_ResponseSchema)` to create a new message.
 */
export const GetFunctions_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 28, 1);
/**
 * Describes the message tfplugin6.CallFunction.
 * Use `create(CallFunctionSchema)` to create a new message.
 */
export const CallFunctionSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 29);
/**
 * Describes the message tfplugin6.CallFunction.Request.
 * Use `create(CallFunction_RequestSchema)` to create a new message.
 */
export const CallFunction_RequestSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 29, 0);
/**
 * Describes the message tfplugin6.CallFunction.Response.
 * Use `create(CallFunction_ResponseSchema)` to create a new message.
 */
export const CallFunction_ResponseSchema = /*@__PURE__*/ messageDesc(file_tfplugin6_tfplugin6_7, 29, 1);
/**
 * @generated from enum tfplugin6.StringKind
 */
export var StringKind;
(function (StringKind) {
    /**
     * @generated from enum value: PLAIN = 0;
     */
    StringKind[StringKind["PLAIN"] = 0] = "PLAIN";
    /**
     * @generated from enum value: MARKDOWN = 1;
     */
    StringKind[StringKind["MARKDOWN"] = 1] = "MARKDOWN";
})(StringKind || (StringKind = {}));
/**
 * Describes the enum tfplugin6.StringKind.
 */
export const StringKindSchema = /*@__PURE__*/ enumDesc(file_tfplugin6_tfplugin6_7, 0);
/**
 * ////// Information about what a provider supports/expects
 *
 * @generated from service tfplugin6.Provider
 */
export const Provider = /*@__PURE__*/ serviceDesc(file_tfplugin6_tfplugin6_7, 0);
//# sourceMappingURL=tfplugin6.7_pb.js.map