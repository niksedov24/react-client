import { Input as NextInput } from "@heroui/react"
import type { JSX } from "react"
import { type FieldPath, useController, type Control, type FieldValues } from "react-hook-form"


type Props<TValues extends FieldValues> = { name: FieldPath<TValues>; label: string; placeholder?: string; type?: string; control: Control<TValues>; required?: string; endContent?: JSX.Element; };

const Input = <TValues extends FieldValues>({ name, label, placeholder, type, control, required = "", }: Props<TValues>) => {


    const {
        field,
        fieldState: { invalid },
        formState: { errors }
    } = useController({
        name, control, rules: {
            required
        }
    })



    const rawError = errors[name]?.message;
    const errorMessage = typeof rawError === 'string' ? rawError : "";


    return (
        <NextInput id={name} label={label} placeholder={placeholder} type={type} value={field.value} name={field.name} isInvalid={invalid} onChange={field.onChange} onBlur={field.onBlur} errorMessage={errorMessage} />
    )
}

export default Input