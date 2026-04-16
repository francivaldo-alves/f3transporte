package com.f3transporte.api.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.regex.Pattern;

public class PlacaValidator implements ConstraintValidator<Placa, String> {

    private static final Pattern MERCOSUL = Pattern.compile("^[A-Z]{3}[0-9][A-Z][0-9]{2}$");
    private static final Pattern ANTIGO = Pattern.compile("^[A-Z]{3}[0-9]{4}$");

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return true;
        }
        String val = value.toUpperCase();
        return MERCOSUL.matcher(val).matches() || ANTIGO.matcher(val).matches();
    }
}
