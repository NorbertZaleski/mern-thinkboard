export function formatDate(date){
    return date.toLocaleDateString("pl-EU", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}