import { Controller, useForm } from "react-hook-form"
import { useLazyGetPostByIdQuery } from "../../app/services/postApi"
import { Button, Textarea } from "@heroui/react"
import ErrorMessage from "../error-message"
import { IoMdCreate } from "react-icons/io"
import { useParams } from "react-router-dom"
import { useCreateCommentMutation } from "../../app/services/commentsApi"


type CreateCommentFormData = {
    comment: string
}

const CreateComment = () => {
    const { id } = useParams<{ id: string }>()
    const [createComment] = useCreateCommentMutation()
    const [getPostById] = useLazyGetPostByIdQuery()

    const {
        handleSubmit,
        control,
        formState: { errors },
        setValue
    } = useForm<CreateCommentFormData>()
    const error = (errors.comment?.message as string) ?? ""

    const onSubmit = handleSubmit(async (data) => {
        try {
            if (id) {
                await createComment({ content: data.comment, postId: id }).unwrap()
                setValue("comment", "");
                await getPostById(id).unwrap();
            }

        } catch (error) {
            console.log(error)
        }
    })


    return (
        <form className="flex-grow" onSubmit={onSubmit}>
            <Controller name="comment"
                control={control}
                defaultValue=""
                rules={{
                    required: "Обязательнолое поле"
                }}
                render={({ field }) => (
                    <Textarea
                        {...field}
                        labelPlacement="outside"
                        placeholder="Напишите свой комментарий?"
                        className="mb-5"
                    />
                )}
            />
            {error && <ErrorMessage error={error} />}
            <Button
                color="primary"
                className="flex-end"
                endContent={<IoMdCreate />}
                type="submit"
            >
                Добавить комментарий
            </Button>
        </form>
    )
}

export default CreateComment