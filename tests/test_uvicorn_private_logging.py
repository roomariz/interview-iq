"""Exercise Uvicorn's real formatters with the global privacy record factory."""

import io
import logging

from uvicorn.logging import AccessFormatter, DefaultFormatter

from interview_app_backend.utils.logging_config import setup_logging
from interview_app_backend.utils.private_logging import install


def test_access_formatter_keeps_status_without_request_details():
    install()
    logger = logging.getLogger("uvicorn.access")
    record = logger.makeRecord("uvicorn.access", logging.INFO, "", 0,
                               '%s - "%s %s HTTP/%s" %d',
                               ("private-client:1234", "POST", "/api/interview/evaluate?token=private-token", "1.1", 502), None)
    formatter = AccessFormatter('%(levelprefix)s %(client_addr)s - "%(request_line)s" %(status_code)s', use_colors=False)
    output = formatter.format(record)
    assert "502" in output
    for private in ("private-client", "private-token", "/api/interview/evaluate"):
        assert private not in output


def test_coloured_startup_formatter_does_not_restore_unsanitised_message():
    setup_logging()
    logger = logging.getLogger("uvicorn.error")
    output = io.StringIO()
    handler = logging.StreamHandler(output)
    handler.setFormatter(DefaultFormatter("%(levelprefix)s %(message)s", use_colors=True))
    previous = logger.level
    logger.setLevel(logging.INFO)
    logger.addHandler(handler)
    try:
        logger.info("Started server process [%d]", 12345,
                    extra={"color_message": "Started private server [%d]"})
    finally:
        logger.removeHandler(handler)
        logger.setLevel(previous)
    assert "diagnostic_event" in output.getvalue()
    assert "private" not in output.getvalue()
    assert "%d" not in output.getvalue()
