type Props = {
    message: string | undefined
}

function InputError({message}: Props) {
    return (
    <div className="relative">
        <p className="absolute text-red-500 text-xs">{message}</p>
    </div>
    );
}

export default InputError