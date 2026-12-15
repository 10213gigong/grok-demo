#!/usr/bin/env python3
"""Grok Demo - 간단한 예제 스크립트"""

def greet(name: str = "Grok") -> str:
    return f"안녕, {name}! GitHub API로 만들어졌습니다."

if __name__ == "__main__":
    print(greet())
    print(greet("사용자"))
