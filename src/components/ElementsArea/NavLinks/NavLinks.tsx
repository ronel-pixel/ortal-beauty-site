import "./NavLinks.css";
interface NavLinksProps {
    className: string;
    onItemClick?: () => void;
}

export function NavLinks({ className, onItemClick }: NavLinksProps) {

    const links = [
        {id: "about", text: "אודות"},
        {id: "lashes", text: "הרמת גבות וריסים"},
        {id: "hair", text: "עיצוב שיער"},
        {id: "booking", text: "להזמנת תור"},
        {id: "testimonials", text: "לקוחות ממליצות"},
        {id: "add-review", text: "כתיבת המלצה"},

    ];

    return (
        <ul className={className}>
            {links.map((link) => (
                <li key={link.id}>
                    <a href={`#${link.id}`} onClick={onItemClick}>
                        {link.text}
                    </a>
                </li>
            ))}
			

        </ul>
    );
}
