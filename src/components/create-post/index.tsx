import { Controller, useForm } from "react-hook-form"
import { useCreatePostMutation, useLazyGetAllPostsQuery } from "../../app/services/postApi"
import { Button, Textarea } from "@heroui/react"
import ErrorMessage from "../error-message"
import { IoMdCreate } from "react-icons/io"

type CreatePostFormData = {
    post: string
}

const CreatePost = () => {

    const [createPost] = useCreatePostMutation()
    const [triggerAllPosts] = useLazyGetAllPostsQuery()

    const {
        handleSubmit,
        control,
        formState: { errors },
        setValue
    } = useForm<CreatePostFormData>()
    const error = errors.post?.message

    const onSubmit = handleSubmit(async (data) => {
        try {
            await createPost({ content: data.post }).unwrap()
            setValue("post", "");
            await triggerAllPosts(undefined).unwrap();
        } catch (error) {
            console.log(error)
        }
    })


    return (
        <form className="flex-grow" onSubmit={onSubmit}>
            <Controller name="post"
                control={control}
                defaultValue=""
                rules={{
                    required: "Обязательнолое поле"
                }}
                render={({ field }) => (
                    <Textarea
                        {...field}
                        labelPlacement="outside"
                        placeholder="О чём думаете?"
                        className="mb-5"
                    />
                )}
            />
            {error && <ErrorMessage error={error} />}
            <Button
                color="success"
                className="flex-end"
                endContent={<IoMdCreate />}
                type="submit"
            >
                Добавить пост
            </Button>
        </form>
    )
}

export default CreatePost