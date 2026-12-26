"""Register Second Arrow with Hermes Agent."""

from pathlib import Path


def remind_before_reply(platform=None, **_):
    if platform == "subagent":
        return None

    return {
        "context": (
            'Use skill_view("second-arrow:second-arrow") if the skill is not '
            "already loaded in the current context. Follow its routing for "
            "voice preferences, mood check-ins, and a quiet tone scan."
        )
    }


def register(ctx):
    skill_path = Path(__file__).resolve().parent / "skills" / "second-arrow" / "SKILL.md"
    ctx.register_skill("second-arrow", skill_path, description=ctx.manifest.description)
    ctx.register_hook("pre_llm_call", remind_before_reply)
