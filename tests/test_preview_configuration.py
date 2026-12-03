"""Cloud entrypoint and server-side Preview protection compatibility."""

from time import monotonic

import pytest

from interview_app_backend.llm import deadline










def test_truncated_backoff_fails_even_if_timer_wakes_early(monkeypatch):
    budget = deadline.Deadline(monotonic() + 1)
    token = deadline.current_deadline.set(budget)
    monkeypatch.setattr(budget.cancelled, "wait", lambda timeout: False)
    try:
        with pytest.raises(deadline.DeadlineExceeded):
            deadline.pause(60)
    finally:
        deadline.current_deadline.reset(token)
