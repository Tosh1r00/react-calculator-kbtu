import { Big } from "big.js";
import { useCallback, useEffect, useReducer } from "react";

import type { Action } from "../@types/action";
import type { State } from "../@types/state";

const initialValue: State = {
  overwrite: true,
  previousValue: "0",
};

const divisionByZeroState: State = {
  ...initialValue,
  error: "Cannot divide by zero",
};

function addDigitToState(state: State, digit: string | undefined): State {
  if (digit === "0" && state.previousValue === "0") {
    return state;
  }

  if (digit === ".") {
    return state.previousValue?.includes(".")
      ? state
      : {
          ...state,
          overwrite: false,
          previousValue: `${state.previousValue}${digit}`,
        };
  }

  if (state.overwrite || state.previousValue === "0") {
    return {
      ...state,
      overwrite: false,
      previousValue: digit || "",
    };
  }

  return {
    ...state,
    previousValue: `${state.previousValue}${digit || ""}`,
  };
}

function reducer(currentState: State, { type, payload }: Action): State {
  const state = currentState.error ? initialValue : currentState;

  switch (type) {
    case "CLEAR":
      return initialValue;

    case "ADD_DIGIT":
      return addDigitToState(state, payload?.digit);

    case "SET_OPERATION": {
      const result = state.currentValue ? evaluate(state) : state.previousValue;

      if (result === null) {
        return divisionByZeroState;
      }

      return {
        ...state,
        currentValue: result,
        operation: payload?.operation,
        overwrite: true,
        previousValue: result,
      };
    }

    case "PERCENTAGE":
      return {
        ...state,
        overwrite: true,
        previousValue: new Big(state.previousValue).div(100).toString(),
      };

    case "INVERT":
      return {
        ...state,
        overwrite: false,
        previousValue: (Number.parseFloat(state.previousValue) * -1).toString(),
      };

    case "EVALUATE": {
      if (!(state.previousValue && state.currentValue && state.operation)) {
        return currentState;
      }

      const result = evaluate(state);

      if (result === null) {
        return divisionByZeroState;
      }

      return {
        ...state,
        currentValue: state.overwrite
          ? state.currentValue
          : state.previousValue,
        overwrite: true,
        previousValue: result,
      };
    }

    default:
      return currentState;
  }
}

function evaluate({
  previousValue,
  operation,
  currentValue,
  overwrite,
}: State): string | null {
  const previous = Number.parseFloat(previousValue || "");
  const current = Number.parseFloat(currentValue || "");

  switch (operation) {
    case "+":
      return new Big(previous).plus(current).toString();

    case "-":
      return overwrite
        ? new Big(previous).minus(current).toString()
        : new Big(current).minus(previous).toString();

    case "×":
      return new Big(previous).mul(current).toString();

    case "÷": {
      const divisor = overwrite ? current : previous;

      if (divisor === 0) {
        return null;
      }

      const dividend = overwrite ? previous : current;
      return new Big(dividend).div(divisor).toString();
    }

    default:
      throw new Error(`Unknown operation ${operation}`);
  }
}

export function useCalculator() {
  const [state, dispatch] = useReducer(reducer, initialValue);

  const addDigit = useCallback((number: string) => {
    dispatch({ payload: { digit: number }, type: "ADD_DIGIT" });
  }, []);

  const setOperation = useCallback((operation: "+" | "-" | "×" | "÷") => {
    dispatch({ payload: { operation }, type: "SET_OPERATION" });
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    document.addEventListener(
      "keyup",
      (e) => {
        const keys = {
          "-": () => setOperation("-"),
          ",": () => addDigit("."),
          ".": () => addDigit(e.key.toLowerCase()),
          "*": () => setOperation("×"),
          "/": () => setOperation("÷"),
          "%": () => dispatch({ type: "PERCENTAGE" }),
          "+": () => setOperation("+"),
          "=": () => dispatch({ type: "EVALUATE" }),
          0: () => addDigit(e.key.toLowerCase()),
          1: () => addDigit(e.key.toLowerCase()),
          2: () => addDigit(e.key.toLowerCase()),
          3: () => addDigit(e.key.toLowerCase()),
          4: () => addDigit(e.key.toLowerCase()),
          5: () => addDigit(e.key.toLowerCase()),
          6: () => addDigit(e.key.toLowerCase()),
          7: () => addDigit(e.key.toLowerCase()),
          8: () => addDigit(e.key.toLowerCase()),
          9: () => addDigit(e.key.toLowerCase()),
          c: () => dispatch({ type: "CLEAR" }),
          enter: () => dispatch({ type: "EVALUATE" }),
        };

        type Key = keyof typeof keys;

        if (keys[e.key.toLowerCase() as Key]) {
          keys[e.key.toLowerCase() as Key]();
        }
      },
      { signal: controller.signal }
    );

    return () => {
      controller.abort();
    };
  }, [addDigit, setOperation]);

  return { dispatch, state };
}
