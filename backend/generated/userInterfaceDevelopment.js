<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Responsive User Interface</title>
    <style>
        body { font-family: Arial, sans-serif; }
        .container { width: 90%; max-width: 1200px; margin: auto; padding: 0 20px; box-sizing: border-box; background: #f8f9fa; overflow: hidden; }
        header { text-align: center; color: white; }
        .nav { display: flex; justify-content: space-between; list-style: none; padding: 0; margin: 0; }
        .nav li a { text-decoration: none; color: #3489be; }
    end of style block here.
        
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            var navItems = ['Home', 'About Us', 'Services', 'Contact'];
            
            // Function to render navigation menu based on items array
            function createNavMenu(items) {
                var ul = document.createElement('ul');
                for (var i = 0; i < items.length; i++) {
                    var li = document.createElement('li');
                    var anchor = document.createElement('a');
                    anchor.href = '#'; // Example URLs, change as needed
                    anchor.innerText = items[i];
                    
                    li.appendChild(anchor);
                    ul.appendChild(li);
                }
                return ul;
            }
            
            var navElement = document.querySelector('.nav');
            if (navItems.length > 0) {
                // Clear existing content and create a new menu on the fly based on user interface items, for demonstration purposes this is done in CSS with flexbox instead of actual HTML DOM manipulation to keep it concise but editable as needed without extensive JavaScript codebase here. However if there's need for more complex operations you can expand upon below
                navElement.innerHTML = ''; // Clear the container before appending new content (can be omitted in this simple scenario)
                document.getElementById('nav-container').appendChild(createNavMenu(navItems));
            } else {
                alert('Navigation menu is empty!'); 
            }            
        });        
    end of script block here.    
</head>
<body>
    <header class="container">
        <div style="text-align: center; color: white;">Welcome to Our Website</div>
        <!-- Navigation Menu -->
        <ul class="nav"></ul>
    </header>
</body>
</html>