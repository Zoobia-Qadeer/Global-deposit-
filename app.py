from flask import Flask, render_template, request, redirect
import csv

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/become-member', methods=['GET', 'POST'])
def become_member():
    if request.method == 'POST':
        data = {
            "fullName": request.form['fullName'],
            "email": request.form['email'],
            "organization": request.form.get('organization', ''),
            "country": request.form['country'],
            "role": request.form['role'],
            "message": request.form['message']
        }
        # Store data in CSV file
        with open('members.csv', mode='a', newline='') as file:
            writer = csv.writer(file)
            writer.writerow(data.values())

        return redirect('/thank-you')

    return render_template('become-member.html')

@app.route('/thank-you')
def thank_you():
    return render_template('thank-you.html')

if __name__ == '__main__':
    app.run(debug=True)
