import { useState, useCallback } from "react";
import type { FormErrors, ValidationRules, UseFormReturn } from "../../types";

/**
 * Custom hook for form state management with validation
 * @param initialValues - Initial form values
 * @returns Form state and handlers
 */
export function useForm<T>(initialValues: T): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<FormErrors<T>>>({});

  const handleChange = useCallback(
    (name: keyof T, value: T[keyof T]) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      // Clear error when user starts typing
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const validate = useCallback(
    (validationRules: ValidationRules<T>): boolean => {
      const newErrors: Partial<FormErrors<T>> = {};

      Object.keys(validationRules).forEach((key) => {
        const rule = validationRules[key as keyof T];
        if (rule) {
          const error = rule(values[key as keyof T]);
          if (error) {
            newErrors[key as keyof T] = error;
          }
        }
      });

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    },
    [values]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  const setFormValues = useCallback((newValues: T) => {
    setValues(newValues);
  }, []);

  const setFormErrors = useCallback((newErrors: FormErrors<T>) => {
    setErrors(newErrors);
  }, []);

  return {
    values,
    errors,
    handleChange,
    validate,
    reset,
    setValues: setFormValues,
    setErrors: setFormErrors,
  };
}
