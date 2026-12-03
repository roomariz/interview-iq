"""The retained socket guard prevents accidental provider traffic."""

import socket

import pytest


@pytest.mark.parametrize("method", ["connect", "connect_ex"])
def test_external_connections_remain_blocked(method):
    with socket.socket() as connection:
        with pytest.raises(RuntimeError, match="External network access is disabled"):
            getattr(connection, method)(("203.0.113.1", 443))
