import Field from './field.model.js';

export const createField = async (req, res) => {
    try {
        const fieldData = req.body;
        if (req.file) {
            fieldData.photo = req.file.path; // Guardar la ruta de la foto en el campo 'photo'
        }

        const field = new Field(fieldData);
        await field.save();

        res.status(201).json({ 
            success: true,
            message: 'Campo creado exitosamente', 
            data: field 
        });

    } catch (error) {
        res.status(400).json({ 
            success: false,
            message: 'Error al crear el campo', 
            error: error.message 
        });
    }
}   