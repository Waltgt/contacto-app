from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

contactos = []


@app.route('/contactos', methods=['POST'])
def crear_contacto():
    data = request.get_json()

    nuevo = {
        'id': str(uuid.uuid4()),
        'nombre': data.get('nombre'),
        'apellido': data.get('apellido'),
        'correo': data.get('correo'),
        'razon': data.get('razon'),
        'mensaje': data.get('mensaje'),
    }

    contactos.append(nuevo)

    return jsonify(nuevo), 201


@app.route('/contactos', methods=['GET'])
def listar_contactos():
    return jsonify(contactos), 200


@app.route('/contactos/<id>', methods=['GET'])
def obtener_contacto(id):
    contacto = next((c for c in contactos if c['id'] == id), None)
    if contacto is None:
        return jsonify({'error': 'Contacto no encontrado'}), 404
    return jsonify(contacto), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)
