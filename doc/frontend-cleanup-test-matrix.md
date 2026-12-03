# Test migration acceptance matrix

Audit: 3 December 2026. Comparison: original HEAD `8b3f210` versus cleanup.
Each row names one original test function; cases expand its pytest parameters.
Old UI field names, exact copy and widget callbacks are not claimed as ported
features. Replacement codes identify reviewed assertions, not merely test names.

## Exact accounting

`774 - 210 removed passing cases + 6 new/migrated Python cases = 570`.
The six are the renamed pipeline regression (1), moved provider regressions (2),
new external-network guards (2), and extra three/five workflow parameter (1).
Original selected tests: 804 = 774 passed + 30 skipped. Original deselected: 11.
Cleanup selected tests: 600 = 570 passed + 30 skipped. Cleanup deselected: 3.
Closure selected tests: 604 = 574 passed + 30 skipped; 3 remain deselected.
Eight removed browser cases were already deselected and never explain passing loss.
`check_providers.py::test_provider` is a manual utility, not a collected test.

Obsolete = retired implementation/representation only; replaced = current contract
asserted at a new boundary; redundant = equivalent retained business assertions;
gap = exact integration/scenario parity remains unverified. A gap is not by itself
a demonstrated implementation regression. The historical 570-case result is preserved; recovery reran the final 574-case baseline. Normalised original assertions and row
decisions are preserved in [the assertion inventory](frontend-cleanup-assertions.json).

## Reviewed assertion references

- **A1**: web/tests/acceptance.test.ts: protected Preview headers and no secrets in URL/body/output.
- **A2**: web/tests/acceptance.test.ts: missing/null/partial scores, invalid question batches and context fail closed.
- **A3**: web/tests/acceptance.test.ts: malformed/oversized bodies, transport failure and all nine HTTP statuses.
- **A4**: web/tests/acceptance.test.ts: stable retry visitor and separate fresh identities.
- **A5**: web/tests/acceptance.test.ts: trust/confidence summary branches, 70% summary distinct from fail, all score bands.
- **B1**: web/e2e/interview.spec.ts: full five-step flow, same retry body/topics, trimmed answer, cached example, export secrecy.
- **B2**: web/e2e/interview.spec.ts: mobile/tab isolation, refresh clearing and escaped feedback.
- **B3**: web/e2e/interview.spec.ts: restart cancels pending question; stale result cannot enter the UI.
- **B4**: web/e2e/interview.spec.ts: mismatched evaluation preserves draft and zero recorded answers.
- **B5**: web/e2e/interview.spec.ts: Back to Setup preserves fields; restart clears them; empty answer disabled.
- **P1**: web/tests/presentation.test.ts: empty coaching, escaping, nonempty trust labels and single confidence notice.
- **P2**: web/tests/presentation.test.ts: partial/empty summaries, notes/recap, bounded history and assessment bands.
- **U1**: web/tests/session.test.ts: completed workflow, score bands, no shared answer history or verdict/confidence conflation.
- **R1**: tests/test_feedback_integrity_regression.py::test_fixture_through_scoring_pipeline (renamed; backend assertions retained).
- **R2**: tests/test_provider_cancellation.py: two provider cancellation/routing tests moved without changing their assertions.
- **R3**: tests/test_feedback_integrity_regression.py: question-bound followup, no invented repeat gap, trust-gated memory.
- **R4**: tests/test_question_control_layer.py and test_question_sequence_progression.py: context, variation and valid fallback assertions.
- **R5**: tests/test_semantic_similarity_evaluation.py: reference-answer/similarity service assertions remain.
- **S1**: acceptance source/consumer scan: no client provider imports; API calls question_service directly.
- **G1**: Closed: web/e2e/fastapi.spec.ts exercises production Next.js, its proxy, actual FastAPI and provider-boundary fixtures for one/five/retry workflows.
- **G2**: Relevant assertions migrated: four evaluation and four journey cases in web/e2e/scenarios.spec.ts. See [scenario decisions](frontend-cleanup-scenarios.md) for copy differences.

## Complete removed-function matrix

| Original test | Cases/status | Classification | Assertion evidence or limitation |
|---|---|---|---|
| `tests/test_anonymous_identity_logging.py::test_session_identity_stable_and_separate` | 1 passed | replaced | A4 |
| `tests/test_app_paste_fix.py::test_main_injects_paste_fix_on_question_screen` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_app_paste_fix.py::test_main_skips_paste_fix_off_question_screen` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_backend_workflow.py::test_session_defaults_and_question_requests_are_isolated` | 1 passed | replaced | U1+B3 |
| `tests/test_backend_workflow.py::test_restart_does_not_apply_stale_question_result` | 1 passed | replaced | B3 |
| `tests/test_backend_workflow.py::test_frontend_does_not_import_provider_or_business_services` | 1 passed | replaced | S1 |
| `tests/test_community_cloud_demo.py::test_approved_configuration` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_community_cloud_demo.py::test_bad_cloud_configuration_is_rejected` | 9 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_community_cloud_demo.py::test_bad_configuration_stops_before_welcome` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_community_cloud_demo.py::test_missing_cloud_secrets_stops_without_backend_requests` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_community_cloud_demo.py::test_private_streamlit_secrets_are_used_only_in_server_headers` | 1 passed | replaced | A1 |
| `tests/test_community_cloud_demo.py::test_downloaded_feedback_identifies_demonstration_without_credentials` | 1 passed | replaced | B1 |
| `tests/test_community_cloud_demo.py::test_demonstration_notice_covers_all_feedback_screens` | 8 passed | replaced | B1 |
| `tests/test_evaluation_pipeline.py::test_pipeline_summary_is_user_facing` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_pipeline.py::test_reliability_card_matches_user_copy` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_pipeline.py::test_reliability_card_reflects_low_backend_trust` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_pipeline.py::test_reliability_card_uses_pattern_based_interpretation` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_scenarios.py::test_score_consistency_gap_reduces_trust` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_evaluation_scenarios.py::test_low_trust_pass_case_shows_review_cue` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_scenarios.py::test_memory_storage_rules_and_cap` | 1 passed | obsolete | Old future_session_memory persistence gate/cap is removed with retired UI. HEAD session_feedback._apply_answer_feedback called _update_adaptation_state BEFORE checking memory_allowed; therefore current per-session adaptation is not a lost trust gate. Backend memory validation retained in test_memory_requires_validation_and_trust. |
| `tests/test_evaluation_scenarios.py::test_memory_count_cannot_invent_repeat_gaps` | 1 passed | redundant | R3 |
| `tests/test_evaluation_scenarios.py::test_takeaway_quality` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_scenarios.py::test_trust_display_integrity` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_targeted_trust.py::test_empty_trust_fallback_never_renders_blank_text` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_evaluation_targeted_trust.py::test_exact_review_cue_matches_current_copy` | 1 passed | obsolete | Tests old Python reliability-card/trust-display/takeaway adapter shape and exact copy. Next directly renders backend trust/detail with its own labels; this predates cleanup. Current low-trust/high-decision/zero-score-confidence rendering and blank fallback have explicit assertions in web/tests/presentation.test.ts, but old depth/grounding/copy fields are not a current replacement contract. |
| `tests/test_feedback_integrity_regression.py::test_live_fixture_through_scoring_pipeline_and_ui` | 1 passed | replaced | R1 |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_score_display_mapping_uses_expected_bands` | 1 passed | replaced | All four bands tested; old literal Unicode score_bar is obsolete in meter-based React rendering. |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_feedback_payload_normalisation_keeps_scores_and_notes` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_strengths_are_prioritised_by_signal_strength` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_improvements_are_prioritised_by_issue_context` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_follow_up_uses_current_answer_decision` | 1 passed | replaced | R3+B1 |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_follow_up_does_not_infer_repeated_gap_from_memory` | 1 passed | redundant | R3 |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_follow_up_for_irrelevant_answers_is_direct` | 1 passed | redundant | R3 |
| `tests/test_feedback_screen.py::TestFeedbackFormatting::test_score_consistency_helper_is_calm_and_specific` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_render_feedback_uses_mockup_aligned_defaults` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_render_feedback_shows_score_consistency_guard` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_view_technical_breakdown_switches_to_summary` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_render_feedback_uses_summary_label_on_last_question` | 1 passed | replaced | Finds/clicks exact View Session Summary after fifth evaluation. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_advance_next_question_moves_to_summary_after_fifth_question` | 1 passed | replaced | Clicks next after each answer, summary on fifth; asserts completion heading and exported questions_completed=5. Framework session_complete flag obsolete. |
| `tests/test_feedback_screen_flow.py::TestFeedbackFlow::test_render_feedback_shows_relevance_gate_nudge` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_main_logs_resolved_model_name_on_startup` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_session_question_flow_progresses_across_multiple_turns` | 1 passed | replaced | B1 |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_repeated_topic_is_avoided_in_prompt` | 1 passed | redundant | R4 |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_question_topics_are_persisted_after_start` | 1 passed | replaced | B1 |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_duplicate_topic_failure_falls_back` | 1 passed | redundant | R4 |
| `tests/test_full_question_loop.py::TestFullQuestionLoop::test_navigation_keeps_session_state_intact` | 1 passed | replaced | B5 |
| `tests/test_interview_api_client.py::test_question_posts_once_with_server_auth_and_validates_count` | 1 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_status_errors_do_not_expose_backend_body_or_retry` | 9 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_network_failures_are_friendly` | 2 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_invalid_success_responses_are_rejected` | 3 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_insecure_remote_urls_and_missing_secret_are_rejected` | 1 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_environment_configuration_is_supported` | 1 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_streamlit_secrets_configuration_is_supported` | 1 passed | replaced | A2+A3 |
| `tests/test_interview_api_client.py::test_context_response_requires_profile_and_limits` | 1 passed | replaced | A2+A3 |
| `tests/test_local_streamlit_backend.py::test_streamlit_interview_with_local_fastapi` | 3 passed | replaced | G1: web/e2e/fastapi.spec.ts; real production Next proxy and FastAPI, provider-boundary fixtures; one/five/retry assertions and backend trace. |
| `tests/test_playwright_interview_evaluation.py::test_interview_evaluation_cases` | 4 deselected | replaced | G2: web/e2e/scenarios.spec.ts; four scenarios for each original function. See frontend-cleanup-scenarios.md for every assertion family and pre-existing copy differences. |
| `tests/test_playwright_interview_evaluation.py::test_full_journey_end_to_end` | 4 deselected | replaced | G2: web/e2e/scenarios.spec.ts; four scenarios for each original function. See frontend-cleanup-scenarios.md for every assertion family and pre-existing copy differences. |
| `tests/test_preview_configuration.py::test_preview_bypass_is_header_only_and_redirects_are_blocked` | 1 passed | replaced | A1 |
| `tests/test_preview_configuration.py::test_preview_bypass_is_optional` | 1 passed | replaced | A1 |
| `tests/test_preview_configuration.py::test_cloud_entrypoint_renders_existing_welcome_screen` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_preview_configuration.py::test_cloud_frontend_manifest_resolves_to_frontend_only_requirements` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_control_layer.py::TestQuestionControlLayer::test_question_job_status_transitions_are_enforced` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_fallback_ui.py::test_question_screen_renders_generic_fallback_without_multiline_cv_or_jd_text` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_fallback_ui.py::test_locked_question_screen_shows_submitted_answer_expander` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_question_fallback_ui.py::test_question_screen_does_not_render_duplicate_question_heading` | 1 passed | obsolete | Old renderer heading/markdown calls removed; current question is one h1. |
| `tests/test_question_fallback_ui.py::test_question_generation_timeout_recovery_uses_backup_question` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_fallback_ui.py::test_question_generation_failure_recovery_uses_backup_question` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_fallback_ui.py::test_timeout_fallback_is_not_overwritten_by_late_completion` | 1 passed | obsolete | Timeout backup-question state no longer exists; current Restart stale response cancellation is explicitly checked by web/e2e/interview.spec.ts but does not replace this obsolete fallback state assertion. |
| `tests/test_question_fallback_ui.py::test_cancelled_question_generation_stops_before_client_lookup` | 1 passed | replaced | R2 |
| `tests/test_question_fallback_ui.py::test_question_generation_uses_one_openrouter_model` | 1 passed | replaced | R2 |
| `tests/test_question_generation_contract.py::test_empty_question_generation_response_stops_flow_cleanly` | 1 passed | replaced | A2+B1 |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_main_does_not_render_request_log_on_question_screen` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_answer_evaluation_screen_is_info_only` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_query_param_route_is_only_applied_once` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_main_cleans_bad_widget_state_before_rendering` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_question_screen_renders_answer_layout` | 1 passed | replaced | B1 |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_welcome_with_active_session_routes_to_question` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_navigation.py::TestFullQuestionLoop::test_launch_flag_forces_question_screen` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_sample_answer_screen_routes_from_feedback_view` | 1 passed | replaced | Clicks Show Example Answer and asserts Stronger answer example heading. |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_generating_question_screen_routes_to_preparing_view` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_question_screen_renders_warning_banner` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_start_interview_uses_llm_generated_question` | 1 passed | redundant | R4 |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_setup_screen_start_button_uses_validation_callback` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_question_loop_rendering.py::TestFullQuestionLoop::test_question_submit_button_stays_enabled_for_short_draft` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_loop_widgets.py::TestFullQuestionLoop::test_question_submit_button_is_disabled_when_answer_is_empty` | 1 passed | replaced | B5 |
| `tests/test_question_progression_recovery.py::test_empty_or_invalid_batch_preserves_session` | 3 passed | replaced | A2+B1 |
| `tests/test_question_progression_recovery.py::test_pending_or_unconsumed_request_is_not_dispatched_twice` | 1 passed | replaced | B1 |
| `tests/test_question_progression_recovery.py::test_api_error_is_safe_and_does_not_consume_another_question` | 1 passed | replaced | A3+B1 |
| `tests/test_question_worker_snapshot.py::test_worker_cancellation_does_not_read_streamlit_state` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_question_worker_snapshot.py::test_worker_payload_copies_mutable_context` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_readiness_current_contracts.py::test_real_session_defaults_and_trust_gate_control_memory` | 1 passed | obsolete | Old future_session_memory persistence gate/cap is removed with retired UI. HEAD session_feedback._apply_answer_feedback called _update_adaptation_state BEFORE checking memory_allowed; therefore current per-session adaptation is not a lost trust gate. Backend memory validation retained in test_memory_requires_validation_and_trust. |
| `tests/test_request_log_panel.py::test_render_request_log_panel_accepts_snake_case_summary_keys` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_request_log_panel.py::test_running_request_logs_as_warning_summary` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_request_log_panel.py::test_request_log_panel_auto_expands_for_running_requests` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_semantic_similarity_evaluation.py::TestSemanticSimilarityEvaluation::test_submit_answer_stores_reference_answer_and_similarity_score` | 1 passed | redundant | R5 |
| `tests/test_session_manager.py::test_initialize_session_state` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_session_manager.py::test_restart_session` | 1 passed | replaced | B3+B5 |
| `tests/test_session_manager.py::test_exit_session` | 1 passed | replaced | B1 |
| `tests/test_session_manager.py::test_restart_session_resets_flow_state` | 1 passed | replaced | B3+B5 |
| `tests/test_session_manager.py::test_exit_session_returns_to_welcome_with_reset_state` | 1 passed | replaced | B1 |
| `tests/test_session_manager.py::test_start_interview_toggles_loading_state` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_session_manager.py::test_start_interview_uses_setup_values` | 1 passed | replaced | B1 |
| `tests/test_session_manager.py::test_start_interview_requires_required_setup_fields` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_session_manager.py::test_start_interview_clears_previous_setup_error_when_valid` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_session_manager.py::test_is_setup_valid_requires_required_fields` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_session_manager.py::test_is_setup_valid_rejects_missing_fields` | 1 passed | obsolete | Retired view helper/state validation; Next uses fixed required selects and backend-validated verdicts. No feature port was requested. |
| `tests/test_session_manager.py::test_get_setup_validation_state_marks_missing_fields` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_session_manager.py::test_return_to_setup_preserves_setup_flow_values` | 1 passed | replaced | B5 |
| `tests/test_session_manager.py::test_clear_and_submit_message_state_is_available` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_session_manager.py::test_submit_answer_sets_error_when_empty` | 1 passed | replaced | B5 |
| `tests/test_session_manager.py::test_submit_answer_handles_evaluation_failures_without_crashing` | 1 passed | replaced | A3+B4 |
| `tests/test_session_manager.py::test_clear_answer_resets_input` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_session_manager.py::test_update_answer_sets_current_value` | 1 passed | obsolete | Old Python view adapter, prioritisation helper, framework callback/state/loading widget or configurable Python HTTP client representation removed with retired UI. Current Next already used direct typed payload/rendering and different controls at original HEAD; no assertion-equivalent replacement or feature addition is claimed. |
| `tests/test_session_manager.py::test_update_answer_sets_current_value_from_text_area_change` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_session_manager.py::test_show_sample_answer_stores_generated_example` | 1 passed | replaced | B1 |
| `tests/test_session_manager.py::test_return_to_feedback_navigates_back` | 1 passed | replaced | Returns Back to Feedback and successfully clicks Next Question afterwards. |
| `tests/test_session_manager_relevance_gate.py::test_submit_answer_skips_memory_for_irrelevant_answers` | 1 passed | obsolete | Old future_session_memory persistence gate/cap is removed with retired UI. HEAD session_feedback._apply_answer_feedback called _update_adaptation_state BEFORE checking memory_allowed; therefore current per-session adaptation is not a lost trust gate. Backend memory validation retained in test_memory_requires_validation_and_trust. |
| `tests/test_session_manager_trimmed_answer.py::test_submit_answer_persists_trimmed_answer` | 1 passed | replaced | B1 |
| `tests/test_session_manager_validation.py::TestIsValidEvaluationForStorage::test_valid_evaluation_with_all_dimensions` | 1 passed | replaced | A2 |
| `tests/test_session_manager_validation.py::TestIsValidEvaluationForStorage::test_empty_scores_dict` | 1 passed | replaced | A2 |
| `tests/test_session_manager_validation.py::TestIsValidEvaluationForStorage::test_partial_scores` | 1 passed | replaced | A2 |
| `tests/test_session_manager_validation.py::TestIsValidEvaluationForStorage::test_none_scores` | 1 passed | replaced | A2 |
| `tests/test_session_manager_validation.py::TestIsValidEvaluationForStorage::test_missing_scores_key` | 1 passed | replaced | A2 |
| `tests/test_session_summary_screen.py::TestSessionSummaryScreen::test_render_session_summary_shows_evaluation_notice_once` | 1 passed | replaced | P1 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_from_raw_with_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_from_raw_empty` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_view_with_session_state` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_view_counts_actual_answers` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_view_uses_existing_summary` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_view_backfills_missing_sections_from_feedback` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_view_uses_answer_history_when_live_feedback_is_missing` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_valid_answer_with_all_required_dimensions` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_valid_answer_empty_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_valid_answer_partial_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_valid_answer_missing_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_valid_answer_none_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_degraded_evaluation_low_trust` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_degraded_evaluation_medium_trust` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_degraded_evaluation_low_confidence` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_is_degraded_evaluation_high_trust` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_ignores_empty_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_ignores_partial_scores` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_flags_degraded_evaluations` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_uses_singular_wording_for_one_degraded_answer` | 1 passed | replaced | A5+P2 |
| `tests/test_session_summary_view.py::TestSessionSummaryView::test_build_summary_all_invalid` | 1 passed | replaced | A5+P2 |
| `tests/test_streamlit_entrypoint.py::test_cloud_startup_without_repository_on_python_path` | 3 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_styles.py::TestStylesInjection::test_inject_styles_uses_streamlit_markdown_with_shared_css` | 1 passed | obsolete | Retired Python framework/UI state, configuration, backup-question, invalid stored-history or cross-session memory representation. Next.js behaviour already differed at original HEAD; no feature addition is requested. Individual old assertions remain visible below. |
| `tests/test_summary_presentation_regression.py::test_summary_score_thresholds` | 8 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_individual_answer_bands_remain_distinct` | 8 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_individual_reasoning_gate_and_session_average_remain_distinct` | 1 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_recap_retains_all_stored_takeaways_for_partial_and_complete_sessions` | 3 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_existing_blank_history_can_use_matching_feedback_without_mutation` | 1 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_stale_feedback_is_not_attached_to_latest_answer` | 2 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_recap_uses_recorded_key_issues_when_improvements_are_empty` | 1 passed | replaced | A5+P2 |
| `tests/test_summary_presentation_regression.py::test_recap_escapes_stored_feedback` | 1 passed | replaced | A5+P2 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_confidence_label_renders_for_high_trust` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_confidence_label_renders_for_low_trust` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_grounding_label_renders` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_assessment_text_renders_for_strong_answer` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_assessment_text_renders_for_weak_answer` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_trust_summary_not_empty` | 1 passed | replaced | P1 |
| `tests/test_ui_trust_rendering.py::TestUITrustRendering::test_trust_detail_not_empty` | 1 passed | replaced | P1 |
| `tests/test_verification_client_recovery.py::test_explicit_question_retry_preserves_identity_and_body_length` | 1 passed | replaced | A4+B1 |

## Classification totals (expanded cases)

- deselected, replaced with scoped scenario decisions: 8.
- passed, obsolete: 75.
- passed, redundant: 7.
- passed, replaced: 128 (including G1).

G1 now has combined browser/API replacements. G2 has eight current browser cases;
exact legacy view labels remain a documented pre-existing product difference.
Closure adds four Python confidence regressions: `570 + 4 = 574` passing cases.
The original `774 - 210 + 6 = 570` implementation checkpoint is preserved above.
The 3 G1 cases are a subset of the 128 replacements, not an additional category.
Final recovery: five directly affected confidence cases passed; the selected
suite passed 574, skipped 30 and deselected 3, exit 0. Hash-bound command records
are `acceptance/recovery-confidence.json` and `acceptance/recovery-backend.json`.
G1 and current G2 behavioural responsibilities are closed. Legacy assessment
copy remains a separate product decision; external release gates are not coverage
gaps in these local migration assertions. No assertions were weakened in recovery.
