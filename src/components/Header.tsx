type Props = {
    name: string;
    title: string;
};

function Header({ name, title }: Props) {
    return (
        <header>
            <h1>{name}</h1>
            <p>{title}</p>
        </header>
    );
}

export default Header;