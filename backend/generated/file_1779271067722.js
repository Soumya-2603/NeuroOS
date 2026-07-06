<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>
    <style>
        /* Add some basic styling to our calculator */
        body {
            font-family: Arial, sans-serif;
        }
        
        #calculator {
            width: 300px;
            margin: 40px auto;
            background-color: #f0f0f0;
            padding: 20px;
            border: 1px solid #ccc;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        
        .button {
            width: 25%;
            height: 30px;
            background-color: #4CAF50;
            color: white;
            border: none;
            padding: 5px;
            font-size: 16px;
            cursor: pointer;
        }
        
        .button:hover {
            background-color: #3e8e41;
        }
        
        .result {
            text-align: center;
            font-size: 24px;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
    <div id="calculator">
        <h2>Calculator</h2>
        <form>
            <input type="text" id="result" readonly />
            <button class="button" id="clear">C</button>
            <button class="button" id="backspace">⌫</button>
            <button class="button" id="divide">/</button>
            <button class="button" id="multiply">*</button>
            <button class="button" id="subtract">-</button>
            <button class="button" id="add">+</button>
            <button class="button" id="equal">=</button>
        </form>
    </div>
    
    <!-- Include our JavaScript file -->
    <script src="calculator.js"></script>
</body>
</html>