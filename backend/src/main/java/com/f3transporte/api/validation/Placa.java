package com.f3transporte.api.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = PlacaValidator.class)
public @interface Placa {
    String message() default "Formato de placa inválido. Use Mercosul (ABC1D23) ou antigo (ABC1234)";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
