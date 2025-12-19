        // Simple JS for demo booking interaction
        let selectedDate = null;
        let selectedTime = null;
        let selectedLocation = null;

        document.getElementById('location').addEventListener('change', function() {
            selectedLocation = this.value;
            updateSummary();
        });

        document.querySelectorAll('.day.available').forEach(day => {
            day.addEventListener('click', function() {
                document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
                this.classList.add('selected');
                selectedDate = this.dataset.date;
                updateSummary();
            });
        });

        document.querySelectorAll('.time-slot.available').forEach(slot => {
            slot.addEventListener('click', function() {
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
                selectedTime = this.dataset.time;
                updateSummary();
            });
        });

        function updateSummary() {
            if (selectedLocation && selectedDate && selectedTime) {
                document.getElementById('summary').style.display = 'block';
                document.getElementById('sum-location').textContent = selectedLocation;
                document.getElementById('sum-date').textContent = selectedDate;
                document.getElementById('sum-time').textContent = selectedTime;
            }
        }

        document.getElementById('confirm-btn').addEventListener('click', function() {
            alert('Booking confirmed! Enjoy your game.');
            // Reset for demo
            selectedDate = null;
            selectedTime = null;
            selectedLocation = null;
            document.getElementById('summary').style.display = 'none';
            document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
            document.getElmentById('location').value = 'Select a club';
        });
