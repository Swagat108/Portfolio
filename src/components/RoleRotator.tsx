"use client";

import { useEffect, useState } from "react";

type Phase = "visible" | "exiting" | "entering-start" | "entering";

const HOLD_MS = 2500;
const TRANSITION_MS = 450;

function useRoleRotation(count: number) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    if (count <= 1) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let timer: number | undefined;
    let rafOne: number | undefined;
    let rafTwo: number | undefined;
    let paused = document.hidden || reducedMotionQuery.matches;

    function clearPending() {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
      }
      if (rafOne !== undefined) {
        window.cancelAnimationFrame(rafOne);
        rafOne = undefined;
      }
      if (rafTwo !== undefined) {
        window.cancelAnimationFrame(rafTwo);
        rafTwo = undefined;
      }
    }

    function runCycle() {
      if (paused) return;

      timer = window.setTimeout(() => {
        if (paused) return;
        setPhase("exiting");

        timer = window.setTimeout(() => {
          if (paused) return;
          setIndex((current) => (current + 1) % count);
          setPhase("entering-start");

          // Wait two frames so the browser commits the below-the-line start
          // position before transitioning back to y=0.
          rafOne = window.requestAnimationFrame(() => {
            rafTwo = window.requestAnimationFrame(() => {
              if (paused) return;
              setPhase("entering");

              timer = window.setTimeout(() => {
                if (paused) return;
                setPhase("visible");
                runCycle();
              }, TRANSITION_MS);
            });
          });
        }, TRANSITION_MS);
      }, HOLD_MS);
    }

    function syncPauseState() {
      const shouldPause = document.hidden || reducedMotionQuery.matches;
      if (shouldPause === paused) return;

      paused = shouldPause;
      clearPending();
      setPhase("visible");

      if (!paused) {
        runCycle();
      }
    }

    if (!paused) {
      runCycle();
    }

    document.addEventListener("visibilitychange", syncPauseState);
    reducedMotionQuery.addEventListener("change", syncPauseState);

    return () => {
      paused = true;
      clearPending();
      document.removeEventListener("visibilitychange", syncPauseState);
      reducedMotionQuery.removeEventListener("change", syncPauseState);
    };
  }, [count]);

  return { index, phase };
}

interface RoleRotatorProps {
  roles: readonly string[];
}

export function RoleRotator({ roles }: RoleRotatorProps) {
  const { index, phase } = useRoleRotation(roles.length);
  const allRolesText = roles.join(" · ");

  const style =
    phase === "exiting"
      ? {
          transform: "translateY(-100%)",
          opacity: 0,
          transition: `transform ${TRANSITION_MS}ms ease-in-out, opacity ${TRANSITION_MS}ms ease-in-out`,
        }
      : phase === "entering-start"
        ? {
            transform: "translateY(100%)",
            opacity: 0,
            transition: "none",
          }
        : {
            transform: "translateY(0)",
            opacity: 1,
            transition:
              phase === "entering"
                ? `transform ${TRANSITION_MS}ms ease-in-out, opacity ${TRANSITION_MS}ms ease-in-out`
                : "none",
          };

  return (
    <p className="font-heading text-[17px] font-semibold uppercase leading-tight tracking-[0.08em] text-[var(--accent-text)] sm:text-[20px] lg:text-[24px]">
      <span className="sr-only">{allRolesText}</span>

      <span
        aria-hidden="true"
        className="block h-[28px] overflow-hidden motion-reduce:hidden sm:h-[32px] lg:h-[36px]"
      >
        <span
          className="inline-block whitespace-nowrap leading-[28px] sm:leading-[32px] lg:leading-[36px]"
          style={style}
        >
          {roles[index]}
        </span>
      </span>

      <span aria-hidden="true" className="hidden motion-reduce:block">
        {allRolesText}
      </span>
    </p>
  );
}
