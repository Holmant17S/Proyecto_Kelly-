<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CRUD</title>
</head>
<body>
    <?php 
        include_once("model/ConDB.php");
        //Instantacion de objeto de tipo conDB
        $data_base = new ConDB();
        var_dump($data_base->con);
    ?>
</body>
</html>