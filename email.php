<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $phone = $_POST["phone"];
    $type = $_POST["type"];
    $date = $_POST["date"];
    $message = $_POST["message"];

    $to = "your-email@example.com";
    $subject = "Новая запись на фотосессию от $name";
    
    $email_message = "Новая заявка с сайта фотографа:\n\n";
    $email_message .= "Имя: $name\n";
    $email_message .= "Телефон: $phone\n";
    $email_message .= "Тип съемки: $type\n";
    $email_message .= "Желаемая дата: $date\n";
    $email_message .= "Комментарий:\n$message\n";

    // mail($to, $subject, $email_message);
    
    // header("Location: thank_you.html");
    // exit();
}
?>