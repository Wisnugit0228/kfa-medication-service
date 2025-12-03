import KFAService from "../services/KFAService.js";


export const getKfaByNameController = async (req, res) => {
    try {
        const { keyword } = req.params;
        const data = await new KFAService().getKfaByName(keyword);
        res.status(200).json({
            status: "success",
            data
        })
    } catch (error) {
        res.status(error.status || 400).json({
            status: "fail",
            message: error.message
        })
    }
}