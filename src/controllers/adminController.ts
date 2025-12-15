import Product from "../models/Product"

export const getPendingProducts = async (req,res) =>{
    try {
        const pendingProducts = await Product.find({status: "pending"}).populate('provider', 'username');
        return res.status(200).json(pendingProducts)
    } catch (error) {
        res.status(500).json({message: `Server Error`})
    }
    
}

export const approveProduct = async (req,res) =>{
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {status: "approved"},
            {new: true}
        )
        res.json({message: "Product approved", product});
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

export const rejectProduct = async(req,res)=>{
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        {status: "rejected"},
        {new: true}
    )
}